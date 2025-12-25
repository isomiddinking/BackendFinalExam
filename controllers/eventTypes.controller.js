const { EventType } = require("../models");
const {
  validateEventTypes,
} = require("../validation/eventTypesValidation");
const { Op } = require("sequelize");

exports.createEventType = async (req, res) => {
  const { error } = validateEventTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const eventType = await EventType.create(req.body);
    return res.status(201).json({
      message: "eventType status created successfully",
      eventType,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getEventTypes = async (req, res) => {
  try {
    const ticketstatuss = await EventType.findAll();
    res.status(200).send(ticketstatuss);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEventTypeById = async (req, res) => {
  try {
    const eventType = await EventType.findByPk(req.params.id);
    if (!eventType)
      return res.status(404).send("eventType status not found");
    res.status(200).send(eventType);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateEventType = async (req, res) => {
  const { error } = validateEventTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const eventType = await EventType.findByPk(req.params.id);
    if (!eventType)
      return res.status(404).send("eventType status not found");

    await eventType.update(req.body);
    res.status(200).json({
      message: "eventType status updated successfully",
      eventType,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteEventType = async (req, res) => {
  try {
    const eventType = await EventType.findByPk(req.params.id);
    if (!eventType)
      return res.status(404).send("eventType status not found");

    const deletedData = eventType.toJSON();
    await eventType.destroy();

    res.status(200).json({
      message: "eventType status deleted successfully",
      deletedEventType: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchEventType = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).send("At least one search parameter is required");
    }

    const eventTypes = await EventType.findAll({
      where: {
        name: {
          [Op.iLike]: `%${name}%`,
        },
      },
    });

    res.status(200).json(eventTypes);
  } catch (error) {
    res.status(500).send(error.message);
  }
};