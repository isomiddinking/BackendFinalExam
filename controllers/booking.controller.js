const { Bookings, Carts, PaymentMethods, DeliveryMethods } = require("../models");
const { validateBooking } = require("../validation/bookingValidation");
const { Op } = require("sequelize");

exports.createBooking = async (req, res) => {
  const { error } = validateBooking(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const booking = await Bookings.create(req.body);
    return res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getBookings = async (req, res) => {
  try {
    const bookings = await Bookings.findAll();
    res.status(200).send(bookings);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Bookings.findByPk(req.params.id, {
            include: [{model: Carts, as: 'cart'}, {model: PaymentMethods, as: "payment"}, {model: DeliveryMethods, as: "delivery"}]
    });
    if (!booking) return res.status(404).send("Booking not found");
    res.status(200).send(booking);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateBooking = async (req, res) => {
  const { error } = validateBooking(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const booking = await Bookings.findByPk(req.params.id);
    if (!booking) return res.status(404).send("Booking not found");

    await booking.update(req.body);
    res.status(200).json({
      message: "Booking updated successfully",
      booking,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Bookings.findByPk(req.params.id);
    if (!booking) return res.status(404).send("Booking not found");

    const deletedData = booking.toJSON();
    await booking.destroy();

    res.status(200).json({
      message: "Booking deleted successfully",
      deletedBooking: deletedData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchBooking = async (req, res) => {
  const { cart_id, status_id } = req.query;

  if (!cart_id && !status_id) {
    return res.status(400).json({
      message: "Search parameter is required"
    });
  }

  const where = {};
  if (cart_id) where.cart_id = cart_id;
  if (status_id) where.status_id = status_id;

  const data = await Bookings.findAll({ where });
  res.json(data);
};
