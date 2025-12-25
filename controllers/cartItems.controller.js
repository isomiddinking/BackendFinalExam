const { CartItems, Tickets, Carts } = require("../models");
const { validateCartItem } = require("../validation/cartItemValidation");
const { Op } = require("sequelize");

exports.createCartItem = async (req, res) => {
  const { error } = validateCartItem(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const cartItem = await CartItems.create(req.body);
    return res.status(201).json({
      message: "Cart item created successfully",
      cartItem,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getCartItems = async (req, res) => {
  try {
    const cartItems = await CartItems.findAll();
    res.status(200).send(cartItems);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCartItemById = async (req, res) => {
  try {
    const cartItem = await CartItems.findByPk(req.params.id,{
      include: [{model: Tickets, as: 'ticket'}, {model: Carts, as: "cart"}]

    });
    if (!cartItem) return res.status(404).send("Cart item not found");
    res.status(200).send(cartItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCartItem = async (req, res) => {
  const { error } = validateCartItem(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const cartItem = await CartItems.findByPk(req.params.id);
    if (!cartItem) return res.status(404).send("Cart item not found");

    await cartItem.update(req.body);
    res.status(200).json({
      message: "Cart item updated successfully",
      cartItem,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCartItem = async (req, res) => {
  try {
    const cartItem = await CartItems.findByPk(req.params.id);
    if (!cartItem) return res.status(404).send("Cart item not found");

    const deletedData = cartItem.toJSON();
    await cartItem.destroy();

    res.status(200).json({
      message: "Cart item deleted successfully",
      deletedCartItem: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCartItem = async (req, res) => {
  try {
    const { cart_id, ticket_id } = req.query;

    if (!cart_id && !ticket_id) {
      return res.status(400).json({
        message: "Search parameter is required (cart_id or ticket_id)"
      });
    }

    const where = {};
    if (cart_id) where.cart_id = cart_id;
    if (ticket_id) where.ticket_id = ticket_id;

    const cartItems = await CartItems.findAll({ where });

    res.status(200).json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};