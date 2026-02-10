const mongoose = require('mongoose');

const EventModel = require('../models/event');
const EventRegistrationModel = require('../models/eventRegistration');

const eventRegistrationsService = {};

function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  // eslint-disable-next-line no-restricted-globals
  if (isNaN(date.getTime())) return null;
  return date;
}

async function countActiveRegs(eventId) {
  return EventRegistrationModel.countDocuments({
    eventId: mongoose.Types.ObjectId(eventId),
    isCancelled: false
  });
}

eventRegistrationsService.register = async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.eventId).exec();
    if (!event || event.isArchived) {
      return { statusCode: 404, message: 'Event not found', data: null, res };
    }
    if (!event.isPublished) {
      return { statusCode: 403, message: 'Event not published', data: null, res };
    }
    if (!event.registrationOpen) {
      return { statusCode: 403, message: 'Registrations are closed', data: null, res };
    }

    const { firstName, lastName, mobileNo } = req.body;
    if (!firstName || !lastName || !mobileNo) {
      return { statusCode: 400, message: 'Missing required fields', data: null, res };
    }

    if (!/^[0-9]{10}$/.test(String(mobileNo))) {
      return { statusCode: 400, message: 'Invalid mobileNo', data: null, res };
    }

    if (event.capacity > 0) {
      const current = await countActiveRegs(event.id);
      if (current >= event.capacity) {
        return { statusCode: 409, message: 'Event capacity reached', data: null, res };
      }
    }

    const dob = parseDate(req.body.dob);
    if (req.body.dob && !dob) {
      return { statusCode: 400, message: 'Invalid dob', data: null, res };
    }

    const payload = {
      eventId: event.id,
      firstName,
      middleName: req.body.middleName || '',
      lastName,
      mobileNo: String(mobileNo),
      gender: req.body.gender || '',
      dob: dob || undefined,
      sabha: req.body.sabha || '',
      transport: req.body.transport || 'Bus',
      isNew: Boolean(req.body.isNew),
      seva: Number.isFinite(Number(req.body.seva)) ? Number(req.body.seva) : 0,
      isCancelled: false,
      cancelledAt: undefined
    };

    const reg = await EventRegistrationModel.create(payload);
    return { statusCode: 201, message: 'Registered', data: reg, res };
  } catch (error) {
    // Duplicate registration (unique index eventId+mobileNo)
    if (error && (error.code === 11000 || String(error.message).includes('E11000'))) {
      return { statusCode: 409, message: 'Already registered for this event', data: null, res, error };
    }
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

eventRegistrationsService.list = async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.eventId).exec();
    if (!event) {
      return { statusCode: 404, message: 'Event not found', data: null, res };
    }

    const includeCancelled = req.query.includeCancelled === 'true' || req.query.includeCancelled === '1';
    const query = { eventId: mongoose.Types.ObjectId(event.id) };
    if (!includeCancelled) query.isCancelled = false;

    if (req.query.mobileNo) {
      query.mobileNo = String(req.query.mobileNo);
    }
    if (req.query.sabha) {
      query.sabha = req.query.sabha;
    }
    if (req.query.transport) {
      query.transport = req.query.transport;
    }

    const regs = await EventRegistrationModel.find(query).sort({ createdAt: -1 }).exec();
    return { statusCode: 200, message: 'Event registrations', data: regs, res };
  } catch (error) {
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

eventRegistrationsService.cancel = async (req, res) => {
  try {
    const reg = await EventRegistrationModel.findOne({
      _id: mongoose.Types.ObjectId(req.params.registrationId),
      eventId: mongoose.Types.ObjectId(req.params.eventId)
    }).exec();

    if (!reg) {
      return { statusCode: 404, message: 'Registration not found', data: null, res };
    }
    if (reg.isCancelled) {
      return { statusCode: 200, message: 'Already cancelled', data: reg, res };
    }

    reg.isCancelled = true;
    reg.cancelledAt = new Date();
    await reg.save();

    return { statusCode: 200, message: 'Cancelled', data: reg, res };
  } catch (error) {
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

eventRegistrationsService.stats = async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.eventId).exec();
    if (!event) {
      return { statusCode: 404, message: 'Event not found', data: null, res };
    }

    const agg = await EventRegistrationModel.aggregate([
      { $match: { eventId: mongoose.Types.ObjectId(event.id), isCancelled: false } },
      {
        $project: {
          sabha: 1,
          transport: 1,
          isNew: 1,
          byBus: { $cond: [{ $eq: ['$transport', 'Bus'] }, 1, 0] },
          bySelf: { $cond: [{ $eq: ['$transport', 'Self'] }, 1, 0] },
          newMember: { $cond: [{ $eq: ['$isNew', true] }, 1, 0] },
          existingMember: { $cond: [{ $eq: ['$isNew', false] }, 1, 0] }
        }
      },
      {
        $group: {
          _id: '$sabha',
          total: { $sum: 1 },
          byBus: { $sum: '$byBus' },
          bySelf: { $sum: '$bySelf' },
          new: { $sum: '$newMember' },
          existing: { $sum: '$existingMember' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const total = await EventRegistrationModel.countDocuments({
      eventId: mongoose.Types.ObjectId(event.id),
      isCancelled: false
    });

    return {
      statusCode: 200,
      message: 'Event stats',
      data: {
        eventId: event.id,
        capacity: event.capacity,
        total,
        breakdownBySabha: agg
      },
      res
    };
  } catch (error) {
    return { statusCode: 500, message: 'Internal Server Error', data: null, res, error };
  }
};

module.exports = eventRegistrationsService;

