const { SeatTypes } = require("../models");
const {
  ValidateSeatTypes,
} = require("../validation/seatTypesValidaiton");
const { Op } = require("sequelize");

exports.createSeatTypes = async (req, res) => {
  const { error } = ValidateSeatTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticketstatus = await SeatTypes.create(req.body);
    return res.status(201).json({
      message: "seatTypes status created successfully",
      ticketstatus,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getSeatTypess = async (req, res) => {
  try {
    const seatTypes = await SeatTypes.findAll();
    res.status(200).send(seatTypes);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSeatTypesById = async (req, res) => {
  try {
    const ticketstatus = await SeatTypes.findByPk(req.params.id);
    if (!ticketstatus)
      return res.status(404).send("seatTypes status not found");
    res.status(200).send(ticketstatus);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSeatTypes = async (req, res) => {
  const { error } = ValidateSeatTypes (req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticketstatus = await SeatTypes.findByPk(req.params.id);
    if (!ticketstatus)
      return res.status(404).send("seatTypes status not found");

    await ticketstatus.update(req.body);
    res.status(200).json({
      message: "seatTypes status updated successfully",
      ticketstatus,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSeatTypes = async (req, res) => {
  try {
    const ticketstatus = await SeatTypes.findByPk(req.params.id);
    if (!ticketstatus)
      return res.status(404).send("seatTypes status not found");

    const deletedData = ticketstatus.toJSON();
    await ticketstatus.destroy();

    res.status(200).json({
      message: "seatTypes status deleted successfully",
      deletedSeatTypes: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchSeatTypes = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const seatTypes = await SeatTypes.findAll({
      where: {
        name: { [Op.iLike]: `%${query}%` },
      },
    });
    res.status(200).send(seatTypes);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
