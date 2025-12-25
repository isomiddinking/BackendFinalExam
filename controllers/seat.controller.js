const { Seat, Venue, SeatTypes } = require("../models");
const { validateSeat } = require("../validation/seatValidation");
const { Op } = require("sequelize");

exports.createSeat = async (req, res) => {
  const { error } = validateSeat(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const seat = await Seat.create(req.body);
    return res.status(201).json({
      message: "Seat created successfully",
      seat,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getSeats = async (req, res) => {
  try {
    const seats = await Seat.findAll();
    res.status(200).send(seats);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSeatById = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id,{
      include: [{model: Venue, as: 'venue'}, {model: SeatTypes, as: "seat_type"}]

    });
    if (!seat) return res.status(404).send("Seat not found");
    res.status(200).send(seat);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSeat = async (req, res) => {
  const { error } = validateSeat(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).send("Seat not found");

    await seat.update(req.body);
    res.status(200).json({
      message: "Seat updated successfully",
      seat,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSeat = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).send("Seat not found");

    const deletedData = seat.toJSON();
    await seat.destroy();

    res.status(200).json({
      message: "Seat deleted successfully",
      deletedSeat: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchSeat = async (req, res) => {
  try {
    const { venue_id, sector, text } = req.query;

    if (!venue_id && !sector && !text) {
      return res.status(400).send("At least one search parameter is required");
    }

    const where = {};

    if (venue_id) where.venue_id = venue_id;
    if (sector) where.sector = sector;
    if (text) {
      where.location_in_schema = {
        [Op.iLike]: `%${text}%`,
      };
    }

    const seats = await Seat.findAll({ where });

    res.status(200).json(seats);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
