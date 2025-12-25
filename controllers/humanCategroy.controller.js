const { HumanCategory } = require("../models");
const { validateHumanCategory } = require("../validation/humancategoryValidation");
const { Op } = require("sequelize");

exports.createHumanCategory = async (req, res) => {
  const { error } = validateHumanCategory(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const category = await HumanCategory.create(req.body);
    return res.status(201).json({
      message: "Human Category created successfully",
      category,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getHumanCategories = async (req, res) => {
  try {
    const categories = await HumanCategory.findAll();
    res.status(200).send(categories);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getHumanCategoryById = async (req, res) => {
  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send("Category not found");
    res.status(200).send(category);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateHumanCategory = async (req, res) => {
  const { error } = validateHumanCategory(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send("Category not found");

    await category.update(req.body);
    res.status(200).json({
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteHumanCategory = async (req, res) => {
  try {
    const category = await HumanCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send("Category not found");

    const deletedData = category.toJSON();
    await category.destroy();

    res.status(200).json({
      message: "Category deleted successfully",
      deletedCategory: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchHumanCategory = async (req, res) => {
  try {
    const { name, gender } = req.query;

    if (!name && !gender) {
      return res.status(400).send("At least one search parameter is required");
    }

    const where = {};

    if (name) {
      where.name = { [Op.iLike]: `%${name}%` };
    }

    if (gender) {
      where.gender = { [Op.iLike]: `%${gender}%` };
    }

    const categories = await HumanCategory.findAll({ where });

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).send(error.message);
  }
};