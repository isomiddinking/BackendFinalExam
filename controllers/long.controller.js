const { Lang } = require("../models");
const { validateLang } = require("../validation/langValidation");
const { Op } = require("sequelize");

exports.createLang = async (req, res) => {
  const { error } = validateLang(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const lang = await Lang.create(req.body);
    return res.status(201).json({
      message: "Language created successfully",
      lang,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getLangs = async (req, res) => {
  try {
    const langs = await Lang.findAll();
    res.status(200).send(langs);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLangById = async (req, res) => {
  try {
    const lang = await Lang.findByPk(req.params.id);
    if (!lang) return res.status(404).send("Language not found");
    res.status(200).send(lang);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateLang = async (req, res) => {
  const { error } = validateLang(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const lang = await Lang.findByPk(req.params.id);
    if (!lang) return res.status(404).send("Language not found");

    await lang.update(req.body);
    res.status(200).json({
      message: "Language updated successfully",
      lang,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteLang = async (req, res) => {
  try {
    const lang = await Lang.findByPk(req.params.id);
    if (!lang) return res.status(404).send("Language not found");

    const deletedData = lang.toJSON();
    await lang.destroy();

    res.status(200).json({
      message: "Language deleted successfully",
      deletedLang: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchLang = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).send("At least one search parameter is required");
    }

    const langs = await Lang.findAll({
      where: {
        name: { [Op.iLike]: `%${name}%` },
      },
    });

    res.status(200).json(langs);
  } catch (error) {
    res.status(500).send(error.message);
  }
};