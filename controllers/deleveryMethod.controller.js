const { DeliveryMethods } = require("../models");
const {
  validateDeleveryMethod,
} = require("../validation/deleveryMethodValidation");
const { Op } = require("sequelize");

exports.createDeliveryMethod = async (req, res) => {
  const { error } = validateDeleveryMethod(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const paymentMethod = await DeliveryMethods.create(req.body);
    return res.status(201).json({
      message: "Delivery method created successfully",
      paymentMethod,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getDeliveryMethods = async (req, res) => {
  try {
    const paymentMethods = await DeliveryMethods.findAll();
    res.status(200).send(paymentMethods);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getDeliveryMethodById = async (req, res) => {
  try {
    const paymentMethod = await DeliveryMethods.findByPk(req.params.id);
    if (!paymentMethod)
      return res.status(404).send("Delivery method not found");
    res.status(200).send(paymentMethod);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateDeliveryMethod = async (req, res) => {
  const { error } = validateDeleveryMethod(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const paymentMethod = await DeliveryMethods.findByPk(req.params.id);
    if (!paymentMethod)
      return res.status(404).send("Delivery method not found");

    await paymentMethod.update(req.body);
    res.status(200).json({
      message: "Delivery method updated successfully",
      paymentMethod,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteDeliveryMethod = async (req, res) => {
  try {
    const paymentMethod = await DeliveryMethods.findByPk(req.params.id);
    if (!paymentMethod)
      return res.status(404).send("Delivery method not found");

    const deletedData = paymentMethod.toJSON();
    await paymentMethod.destroy();

    res.status(200).json({
      message: "Delivery method deleted successfully",
      deletedDeliveryMethod: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchDeliveryMethod = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const paymentMethods = await DeliveryMethods.findAll({
      where: {
        name: { [Op.iLike]: `%${query}%` },
      },
    });
    res.status(200).send(paymentMethods);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
