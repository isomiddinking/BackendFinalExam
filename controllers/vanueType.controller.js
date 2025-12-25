const { VenueTypes, Venue, Types } = require("../models");
const { validateVenueTypes } = require("../validation/venueTypesValidation");
const { Op } = require("sequelize");

exports.createVenueType = async (req, res) => {
  const { error } = validateVenueTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueType = await VenueTypes.create(req.body);
    return res.status(201).json({
      message: "Venue type link created successfully",
      venueType,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getVenueTypes = async (req, res) => {
  try {
    const venueTypes = await VenueTypes.findAll();
    res.status(200).send(venueTypes);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getVenueTypeById = async (req, res) => {
  try {
    const venueType = await VenueTypes.findByPk(req.params.id,{
      include: [{model: Venue, as: 'venue'}, {model: Types, as: "type"}]
});
    if (!venueType) return res.status(404).send("Venue type link not found");
    res.status(200).send(venueType);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateVenueType = async (req, res) => {
  const { error } = validateVenueTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueType = await VenueTypes.findByPk(req.params.id);
    if (!venueType) return res.status(404).send("Venue type link not found");

    await venueType.update(req.body);
    res.status(200).json({
      message: "Venue type link updated successfully",
      venueType,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteVenueType = async (req, res) => {
  try {
    const venueType = await VenueTypes.findByPk(req.params.id);
    if (!venueType) return res.status(404).send("Venue type link not found");

    const deletedData = venueType.toJSON();
    await venueType.destroy();

    res.status(200).json({
      message: "Venue type link deleted successfully",
      deletedVenueType: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchVenueType = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const venueTypes = await VenueTypes.findAll({
      where: {
        [Op.or]: [
          { venueId: isNaN(query) ? null : query },
          { typeId: isNaN(query) ? null : query }
        ],
      },
    });
    res.status(200).send(venueTypes);
  } catch (error) {
    res.status(500).send(error.message);
  }
};