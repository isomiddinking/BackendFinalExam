const { Carts, Customer } = require("../models");
const { validateCart } = require("../validation/cartValidation");
const { Op } = require("sequelize");

exports.createCart = async (req, res) => {
  const { error } = validateCart(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const cart = await Carts.create(req.body);
    return res.status(201).json({
      message: "Cart created successfully",
      cart,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getCarts = async (req, res) => {
  try {
    const carts = await Carts.findAll();
    res.status(200).send(carts);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCartById = async (req, res) => {
  try {
    const cart = await Carts.findByPk(req.params.id,{
      include: [{model: Customer, as: 'customer'}]
    });
    if (!cart) return res.status(404).send("Cart not found");
    res.status(200).send(cart);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCart = async (req, res) => {
  const { error } = validateCart(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const cart = await Carts.findByPk(req.params.id);
    if (!cart) return res.status(404).send("Cart not found");

    await cart.update(req.body);
    res.status(200).json({
      message: "Cart updated successfully",
      cart,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCart = async (req, res) => {
  try {
    const cart = await Carts.findByPk(req.params.id);
    if (!cart) return res.status(404).send("Cart not found");

    const deletedData = cart.toJSON();
    await cart.destroy();

    res.status(200).json({
      message: "Cart deleted successfully",
      deletedCart: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCart = async (req, res) => {
  try {
    const { customer_id, status_id } = req.query;

    if (!customer_id && !status_id) {
      return res.status(400).json({
        message: "Search parameter is required (customer_id or status_id)"
      });
    }

    const where = {};

    if (customer_id) where.customer_id = customer_id;
    if (status_id) where.status_id = status_id;

    const carts = await Carts.findAll({ where });

    res.status(200).json(carts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};