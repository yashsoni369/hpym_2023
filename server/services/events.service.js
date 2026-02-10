const EventModel = require('../models/event');

const eventsService = {};

function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  // eslint-disable-next-line no-restricted-globals
  if (isNaN(date.getTime())) return null;
  return date;
}

function toNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

eventsService.create = async (req, res) => {
  try {
    const startAt = parseDate(req.body.startAt);
    const endAt = parseDate(req.body.endAt);

    if (!req.body.name || !startAt || !endAt) {
      return { statusCode: 400, message: 'Invalid event payload', data: null, res };
    }

    if (endAt.getTime() <= startAt.getTime()) {
      return { statusCode: 400, message: 'endAt must be after startAt', data: null, res };
    }

    const capacity = Math.max(0, toNumber(req.body.capacity, 0));

    const event = await EventModel.create({
      name: req.body.name,
      description: req.body.description || '',
      location: req.body.location || '',
      startAt,
      endAt,
      capacity,
      isPublished: Boolean(req.body.isPublished),
      registrationOpen:
        typeof req.body.registrationOpen === 'boolean'
          ? req.body.registrationOpen
          : true,
      isArchived: Boolean(req.body.isArchived)
    });

    return { statusCode: 201, message: 'Event created', data: event, res };
  } catch (error) {
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

eventsService.list = async (req, res) => {
  try {
    const query = { isArchived: false };
    const all = req.query.all === 'true' || req.query.all === '1';

    if (!all) {
      query.isPublished = true;
    } else if (req.query.publishedOnly === 'true' || req.query.publishedOnly === '1') {
      query.isPublished = true;
    }

    if (req.query.archived === 'true' || req.query.archived === '1') {
      delete query.isArchived;
    }

    if (req.query.q) {
      query.name = { $regex: req.query.q, $options: 'i' };
    }

    const from = parseDate(req.query.from);
    const to = parseDate(req.query.to);

    if (from || to) {
      query.startAt = {};
      if (from) query.startAt.$gte = from;
      if (to) query.startAt.$lte = to;
    }

    const events = await EventModel.find(query).sort({ startAt: 1 }).exec();
    return { statusCode: 200, message: 'Events', data: events, res };
  } catch (error) {
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

eventsService.getById = async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.eventId).exec();
    if (!event) {
      return { statusCode: 404, message: 'Event not found', data: null, res };
    }
    return { statusCode: 200, message: 'Event', data: event, res };
  } catch (error) {
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

eventsService.update = async (req, res) => {
  try {
    const update = {};
    const allowed = [
      'name',
      'description',
      'location',
      'capacity',
      'isPublished',
      'registrationOpen',
      'isArchived'
    ];

    for (const key of allowed) {
      if (typeof req.body[key] !== 'undefined') {
        update[key] = req.body[key];
      }
    }

    if (typeof req.body.startAt !== 'undefined') {
      const startAt = parseDate(req.body.startAt);
      if (!startAt) return { statusCode: 400, message: 'Invalid startAt', data: null, res };
      update.startAt = startAt;
    }
    if (typeof req.body.endAt !== 'undefined') {
      const endAt = parseDate(req.body.endAt);
      if (!endAt) return { statusCode: 400, message: 'Invalid endAt', data: null, res };
      update.endAt = endAt;
    }

    if (typeof update.capacity !== 'undefined') {
      update.capacity = Math.max(0, toNumber(update.capacity, 0));
    }

    if (update.startAt && update.endAt && update.endAt.getTime() <= update.startAt.getTime()) {
      return { statusCode: 400, message: 'endAt must be after startAt', data: null, res };
    }

    const event = await EventModel.findByIdAndUpdate(req.params.eventId, { $set: update }, { new: true }).exec();
    if (!event) {
      return { statusCode: 404, message: 'Event not found', data: null, res };
    }

    return { statusCode: 200, message: 'Event updated', data: event, res };
  } catch (error) {
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

module.exports = eventsService;

