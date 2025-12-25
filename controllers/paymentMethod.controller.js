const { PaymentMethods } = require("../models");
const { validatePaymentMethod } = require("../validation/paymentMethodValidation");
const { Op } = require("sequelize");

exports.createPaymentMethod = async (req, res) => {
  const { error } = validatePaymentMethod(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const paymentMethod = await PaymentMethods.create(req.body);
    return res.status(201).json({
      message: "Payment method created successfully",
      paymentMethod,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getPaymentMethods = async (req, res) => {
  try {
    const paymentMethods = await PaymentMethods.findAll();
    res.status(200).send(paymentMethods);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getPaymentMethodById = async (req, res) => {
  try {
    const paymentMethod = await PaymentMethods.findByPk(req.params.id);
    if (!paymentMethod) return res.status(404).send("Payment method not found");
    res.status(200).send(paymentMethod);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updatePaymentMethod = async (req, res) => {
  const { error } = validatePaymentMethod(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const paymentMethod = await PaymentMethods.findByPk(req.params.id);
    if (!paymentMethod) return res.status(404).send("Payment method not found");

    await paymentMethod.update(req.body);
    res.status(200).json({
      message: "Payment method updated successfully",
      paymentMethod,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deletePaymentMethod = async (req, res) => {
  try {
    const paymentMethod = await PaymentMethods.findByPk(req.params.id);
    if (!paymentMethod) return res.status(404).send("Payment method not found");

    const deletedData = paymentMethod.toJSON();
    await paymentMethod.destroy();

    res.status(200).json({
      message: "Payment method deleted successfully",
      deletedPaymentMethod: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchPaymentMethod = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const paymentMethods = await PaymentMethods.findAll({
      where: {
        name: { [Op.iLike]: `%${query}%` }
      }
    });
    res.status(200).send(paymentMethods);
  } catch (error) {
    res.status(500).send(error.message);
  }
};