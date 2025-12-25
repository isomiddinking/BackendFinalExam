const { Region } = require("../models");
const {
  regionValidation,
} = require("../validation/regionValidation");
const { Op } = require("sequelize");

exports.createRegion = async (req, res) => {
  const { error } = regionValidation(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const region = await Region.create(req.body);
    return res.status(201).json({
      message: "region status created successfully",
      region,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getRegions = async (req, res) => {
  try {
    const regions = await Region.findAll();
    res.status(200).send(regions);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getRegionById = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);
    if (!region)
      return res.status(404).send("region status not found");
    res.status(200).send(region);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateRegion = async (req, res) => {
  const { error } = regionValidation (req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const region = await Region.findByPk(req.params.id);
    if (!region)
      return res.status(404).send("region status not found");

    await region.update(req.body);
    res.status(200).json({
      message: "region status updated successfully",
      region,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteRegion = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);
    if (!region)
      return res.status(404).send("region status not found");

    const deletedData = region.toJSON();
    await region.destroy();

    res.status(200).json({
      message: "region status deleted successfully",
      deletedRegion: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchRegion = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const regions = await Region.findAll({
      where: {
        name: { [Op.iLike]: `%${query}%` },
      },
    });
    res.status(200).send(regions);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
