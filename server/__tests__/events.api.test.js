process.env.SKIP_DB_CONNECT = 'true';

const request = require('supertest');

jest.mock('mongoose', () => {
  const actual = jest.requireActual('mongoose');
  return {
    ...actual,
    connect: jest.fn(() => Promise.resolve())
  };
});

// Minimal in-memory mock for Event model
jest.mock('../models/event', () => {
  const docs = new Map();
  let idCounter = 1;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function matches(doc, query) {
    for (const key of Object.keys(query)) {
      const value = query[key];
      if (value && typeof value === 'object' && value.$regex) {
        const re = new RegExp(value.$regex, value.$options || '');
        if (!re.test(doc[key] || '')) return false;
      } else if (value && typeof value === 'object' && (value.$gte || value.$lte)) {
        const time = new Date(doc[key]).getTime();
        if (value.$gte && time < new Date(value.$gte).getTime()) return false;
        if (value.$lte && time > new Date(value.$lte).getTime()) return false;
      } else if (doc[key] !== value) {
        return false;
      }
    }
    return true;
  }

  return {
    __docs: docs,
    create: async (payload) => {
      const now = new Date().toISOString();
      const doc = {
        _id: String(idCounter++),
        ...payload,
        startAt: new Date(payload.startAt).toISOString(),
        endAt: new Date(payload.endAt).toISOString(),
        createdAt: now,
        updatedAt: now,
        id: String(idCounter - 1)
      };
      docs.set(doc._id, doc);
      return clone(doc);
    },
    find: (query) => {
      const results = [...docs.values()].filter((d) => matches(d, query));
      const chain = {
        sort: () => chain,
        exec: async () => clone(results)
      };
      return chain;
    },
    findById: (id) => {
      const chain = {
        exec: async () => (docs.has(String(id)) ? clone(docs.get(String(id))) : null)
      };
      return chain;
    },
    findByIdAndUpdate: (id, update, options) => {
      const chain = {
        exec: async () => {
          const existing = docs.get(String(id));
          if (!existing) return null;
          const next = { ...existing, ...(update.$set || {}), updatedAt: new Date().toISOString() };
          docs.set(String(id), next);
          return options && options.new ? clone(next) : clone(existing);
        }
      };
      return chain;
    }
  };
});

// Minimal in-memory mock for EventRegistration model
jest.mock('../models/eventRegistration', () => {
  const docs = new Map();
  let idCounter = 1;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function key(eventId, mobileNo) {
    return `${eventId}:${mobileNo}`;
  }

  return {
    create: async (payload) => {
      const uniq = key(payload.eventId, payload.mobileNo);
      if (docs.has(uniq)) {
        const err = new Error('E11000 duplicate key error');
        err.code = 11000;
        throw err;
      }
      const now = new Date().toISOString();
      const doc = {
        _id: String(idCounter++),
        ...payload,
        createdAt: now,
        updatedAt: now
      };
      docs.set(uniq, doc);
      return clone(doc);
    },
    countDocuments: async (query) => {
      const values = [...docs.values()];
      return values.filter((d) => {
        if (String(d.eventId) !== String(query.eventId)) return false;
        if (typeof query.isCancelled !== 'undefined' && d.isCancelled !== query.isCancelled) {
          return false;
        }
        return true;
      }).length;
    },
    find: (query) => {
      const values = [...docs.values()].filter((d) => {
        if (String(d.eventId) !== String(query.eventId)) return false;
        if (typeof query.isCancelled !== 'undefined' && d.isCancelled !== query.isCancelled) return false;
        if (query.mobileNo && d.mobileNo !== query.mobileNo) return false;
        if (query.sabha && d.sabha !== query.sabha) return false;
        if (query.transport && d.transport !== query.transport) return false;
        return true;
      });
      const chain = {
        sort: () => chain,
        exec: async () => clone(values)
      };
      return chain;
    },
    findOne: (query) => {
      const values = [...docs.values()];
      const found = values.find(
        (d) =>
          d._id === String(query._id) &&
          String(d.eventId) === String(query.eventId)
      );
      const chain = {
        exec: async () => {
          if (!found) return null;
          const doc = clone(found);
          doc.save = async () => {
            docs.set(key(doc.eventId, doc.mobileNo), clone(doc));
            return clone(doc);
          };
          return doc;
        }
      };
      return chain;
    },
    aggregate: async () => []
  };
});

const { createApp } = require('../app');

describe('Events API', () => {
  test('create, list, update event', async () => {
    const app = createApp();

    const createResp = await request(app)
      .post('/api/events')
      .send({
        name: 'Test Event',
        startAt: '2030-01-01T10:00:00.000Z',
        endAt: '2030-01-01T12:00:00.000Z',
        isPublished: true,
        capacity: 10
      })
      .expect(201);

    expect(createResp.body.data.name).toBe('Test Event');
    const eventId = createResp.body.data._id;

    const listResp = await request(app).get('/api/events').expect(200);
    expect(listResp.body.data.length).toBe(1);

    const updResp = await request(app)
      .put(`/api/events/${eventId}`)
      .send({ registrationOpen: false })
      .expect(200);
    expect(updResp.body.data.registrationOpen).toBe(false);
  });

  test('register and prevent duplicates', async () => {
    const app = createApp();

    const createResp = await request(app)
      .post('/api/events')
      .send({
        name: 'Reg Event',
        startAt: '2030-02-01T10:00:00.000Z',
        endAt: '2030-02-01T12:00:00.000Z',
        isPublished: true,
        capacity: 0
      })
      .expect(201);
    const eventId = createResp.body.data._id;

    await request(app)
      .post(`/api/events/${eventId}/registrations`)
      .send({
        firstName: 'A',
        lastName: 'B',
        mobileNo: '9999999999',
        transport: 'Bus'
      })
      .expect(201);

    await request(app)
      .post(`/api/events/${eventId}/registrations`)
      .send({
        firstName: 'A',
        lastName: 'B',
        mobileNo: '9999999999',
        transport: 'Bus'
      })
      .expect(409);
  });
});

