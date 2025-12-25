const { District, Region } = require("../models");
const { validateDistrict } = require("../validation/districtValidation");
const { Op } = require("sequelize");

exports.createDistrict = async (req, res) => {
  const { error } = validateDistrict(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const district = await District.create(req.body);
    return res.status(201).json({
      message: "District created successfully",
      district,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getDistricts = async (req, res) => {
  try {
    const districts = await District.findAll();
    res.status(200).send(districts);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getDistrictById = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id,{
      include: [{model: Region, as: 'region'}]
    });
    if (!district) return res.status(404).send("District not found");
    res.status(200).send(district);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateDistrict = async (req, res) => {
  const { error } = validateDistrict(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const district = await District.findByPk(req.params.id);
    if (!district) return res.status(404).send("District not found");

    await district.update(req.body);
    res.status(200).json({
      message: "District updated successfully",
      district,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteDistrict = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id);
    if (!district) return res.status(404).send("District not found");

    const deletedData = district.toJSON();
    await district.destroy();

    res.status(200).json({
      message: "District deleted successfully",
      deletedDistrict: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchDistrict = async (req, res) => {
  try {
    const { name, regionId } = req.query;

    if (!name && !regionId) {
      return res.status(400).send("At least one search parameter is required");
    }

    const where = {};

    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (regionId && !isNaN(regionId)) where.regionId = regionId;

    const districts = await District.findAll({ where });

    res.status(200).json(districts);
  } catch (error) {
    res.status(500).send(error.message);
  }
};