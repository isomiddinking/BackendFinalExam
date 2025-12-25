const { VenuePhoto, Venue } = require("../models");
const { validateVenuePhoto } = require("../validation/venuePhotoValidation");
const { Op } = require("sequelize");

exports.createVenuePhoto = async (req, res) => {
  const { error } = validateVenuePhoto(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venuePhoto = await VenuePhoto.create(req.body);
    return res.status(201).json({
      message: "Venue photo added successfully",
      venuePhoto,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getVenuePhotos = async (req, res) => {
  try {
    const venuePhotos = await VenuePhoto.findAll();
    res.status(200).send(venuePhotos);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getVenuePhotoById = async (req, res) => {
  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id,{
      include: [{model: Venue, as: 'venue'}]
    });
    if (!venuePhoto) return res.status(404).send("Photo not found");
    res.status(200).send(venuePhoto);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateVenuePhoto = async (req, res) => {
  const { error } = validateVenuePhoto(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id);
    if (!venuePhoto) return res.status(404).send("Photo not found");

    await venuePhoto.update(req.body);
    res.status(200).json({
      message: "Venue photo updated successfully",
      venuePhoto,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteVenuePhoto = async (req, res) => {
  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id);
    if (!venuePhoto) return res.status(404).send("Photo not found");

    const deletedData = venuePhoto.toJSON();
    await venuePhoto.destroy();

    res.status(200).json({
      message: "Photo deleted successfully",
      deletedPhoto: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchVenuePhoto = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const venuePhotos = await VenuePhoto.findAll({
      where: {
        [Op.or]: [
          { url: { [Op.iLike]: `%${query}%` } },
          { venueId: isNaN(query) ? undefined : query }
        ],
      },
    });
    res.status(200).send(venuePhotos);
  } catch (error) {
    res.status(500).send(error.message);
  }
};