const { TicketStatuses } = require("../models");
const {
  validateTicket_statusMethod,
} = require("../validation/ticketStatusValidation");
const { Op } = require("sequelize");

exports.createTicket_status = async (req, res) => {
  const { error } = validateTicket_statusMethod(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticketstatus = await TicketStatuses.create(req.body);
    return res.status(201).json({
      message: "ticket_status status created successfully",
      ticketstatus,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getTicket_statuss = async (req, res) => {
  try {
    const ticketstatuss = await TicketStatuses.findAll();
    res.status(200).send(ticketstatuss);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTicket_statusById = async (req, res) => {
  try {
    const ticketstatus = await TicketStatuses.findByPk(req.params.id);
    if (!ticketstatus)
      return res.status(404).send("ticket_status status not found");
    res.status(200).send(ticketstatus);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateTicket_status = async (req, res) => {
  const { error } = validateTicket_statusMethod (req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticketstatus = await TicketStatuses.findByPk(req.params.id);
    if (!ticketstatus)
      return res.status(404).send("ticket_status status not found");

    await ticketstatus.update(req.body);
    res.status(200).json({
      message: "ticket_status status updated successfully",
      ticketstatus,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteTicket_status = async (req, res) => {
  try {
    const ticketstatus = await TicketStatuses.findByPk(req.params.id);
    if (!ticketstatus)
      return res.status(404).send("ticket_status status not found");

    const deletedData = ticketstatus.toJSON();
    await ticketstatus.destroy();

    res.status(200).json({
      message: "ticket_status status deleted successfully",
      deletedTicket_status: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchTicket_status = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const ticketstatuss = await TicketStatuses.findAll({
      where: {
        name: { [Op.iLike]: `%${query}%` },
      },
    });
    res.status(200).send(ticketstatuss);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
