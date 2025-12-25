const { Venue, Region, District } = require("../models");
const { validateVenue } = require("../validation/vanueValidation");
const { Op } = require("sequelize");

exports.createVenue = async (req, res) => {
  const { error } = validateVenue(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venue = await Venue.create(req.body);
    return res.status(201).json({
      message: "Venue created successfully",
      venue,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getVenues = async (req, res) => {
  try {
    const venues = await Venue.findAll();
    res.status(200).send(venues);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id,{
      include: [{model: Region, as: 'region'}, {model: District, as: "district"}]

    });
    if (!venue) return res.status(404).send("Venue not found");
    res.status(200).send(venue);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateVenue = async (req, res) => {
  const { error } = validateVenue(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venue = await Venue.findByPk(req.params.id);
    if (!venue) return res.status(404).send("Venue not found");

    await venue.update(req.body);
    res.status(200).json({
      message: "Venue updated successfully",
      venue,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id);
    if (!venue) return res.status(404).send("Venue not found");

    const deletedData = venue.toJSON();
    await venue.destroy();

    res.status(200).json({
      message: "Venue deleted successfully",
      deletedVenue: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.searchVenue = async (req, res) => {
  try {
    const { name, address, site, phone } = req.query;

    if (!name && !address && !site && !phone) {
      return res.status(400).send("At least one search parameter is required");
    }

    const where = {};

    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };
    if (site) where.site = { [Op.iLike]: `%${site}%` };
    if (phone) where.phone = { [Op.iLike]: `%${phone}%` };

    const venues = await Venue.findAll({ where });

    res.status(200).json(venues);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
