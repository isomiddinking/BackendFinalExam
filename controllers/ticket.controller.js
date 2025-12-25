const { Tickets, Event, Seat, TicketStatuses } = require("../models");
const { validateTicket } = require("../validation/ticketValidation");
const { Op } = require("sequelize");

exports.createTicket = async (req, res) => {
  const { error } = validateTicket(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticket = await Tickets.create(req.body);
    return res.status(201).json({
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getTickets = async (req, res) => {
  try {
    const tickets = await Tickets.findAll();
    res.status(200).send(tickets);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTicketById = async (req, res) => {
  try {
    const ticket = await Tickets.findByPk(req.params.id,{
include: [{model: Event, as: 'event'}, {model: Seat, as: "seat"}, {model: TicketStatuses, as: "status"}]
    });
    if (!ticket) return res.status(404).send("Ticket not found");
    res.status(200).send(ticket);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateTicket = async (req, res) => {
  const { error } = validateTicket(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticket = await Tickets.findByPk(req.params.id);
    if (!ticket) return res.status(404).send("Ticket not found");

    await ticket.update(req.body);
    res.status(200).json({
      message: "Ticket updated successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await Tickets.findByPk(req.params.id);
    if (!ticket) return res.status(404).send("Ticket not found");

    const deletedData = ticket.toJSON();
    await ticket.destroy();

    res.status(200).json({
      message: "Ticket deleted successfully",
      deletedTicket: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchTicket = async (req, res) => {
  try {
    const { event_id, status_id, seat_id, ticket_type } = req.query;

    if (!event_id && !status_id && !seat_id && !ticket_type) {
      return res.status(400).json({
        message: "Search parameter is required (event_id, status_id, seat_id, ticket_type)"
      });
    }

    const where = {};
    if (event_id) where.event_id = event_id;
    if (status_id) where.status_id = status_id;
    if (seat_id) where.seat_id = seat_id;
    if (ticket_type) where.ticket_type = ticket_type;

    const tickets = await Tickets.findAll({ where });

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};