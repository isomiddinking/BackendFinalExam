const {
  Event,
  Tickets,
  Venue,
  EventType,
  HumanCategory,
  Lang,
} = require("../models");
const { validateEvent } = require("../validation/eventValidation");
const { Op } = require("sequelize");

exports.createEvent = async (req, res) => {
  const { error } = validateEvent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const event = await Event.create(req.body);
    return res.status(201).json({
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.findAll();
    res.status(200).send(events);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [
        { model: Venue, as: "venue" },
        { model: EventType, as: "event_Type" },
        { model: HumanCategory, as: "human" },
        { model: Lang, as: "lang" },
      ],
    });
    if (!event) return res.status(404).send("Event not found");
    res.status(200).send(event);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateEvent = async (req, res) => {
  const { error } = validateEvent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).send("Event not found");

    await event.update(req.body);
    res.status(200).json({
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).send("Event not found");

    const deletedData = event.toJSON();
    await event.destroy();

    res.status(200).json({
      message: "Event deleted successfully",
      deletedEvent: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchEvent = async (req, res) => {
  try {
    const { name, info, venue_id, event_type_id } = req.query;

    if (!name && !info && !venue_id && !event_type_id) {
      return res.status(400).send("At least one search parameter is required");
    }

    const where = {};

    if (name) {
      where.name = { [Op.iLike]: `%${name}%` };
    }
    if (info) {
      where.info = { [Op.iLike]: `%${info}%` };
    }
    if (venue_id) {
      where.venue_id = venue_id;
    }
    if (event_type_id) {
      where.event_type_id = event_type_id;
    }
    const events = await Event.findAll({ where });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
