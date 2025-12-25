const { CustomerCard, Customer } = require("../models");
const { validateCustomerCard } = require("../validation/customer_cardValidation");
const { Op } = require("sequelize");

exports.createCustomerCard = async (req, res) => {
  const { error } = validateCustomerCard(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const card = await CustomerCard.create(req.body);
    return res.status(201).json({
      message: "Customer card created successfully",
      card,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getCustomerCards = async (req, res) => {
  try {
    const cards = await CustomerCard.findAll();
    res.status(200).send(cards);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCustomerCardById = async (req, res) => {
  try {
    const card = await CustomerCard.findByPk(req.params.id, {
              include: [{model: Customer, as: 'customer'}]
    });
    if (!card) return res.status(404).send("Card not found");
    res.status(200).send(card);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCustomerCard = async (req, res) => {
  const { error } = validateCustomerCard(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const card = await CustomerCard.findByPk(req.params.id);
    if (!card) return res.status(404).send("Card not found");

    await card.update(req.body);
    res.status(200).json({
      message: "Card updated successfully",
      card,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCustomerCard = async (req, res) => {
  try {
    const card = await CustomerCard.findByPk(req.params.id);
    if (!card) return res.status(404).send("Card not found");

    const cardData = card.toJSON();
    await card.destroy();

    res.status(200).json({
      message: "Card deleted successfully",
      deletedCard: cardData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCustomerCard = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const cards = await CustomerCard.findAll({
      where: {
        [Op.or]: [
          { number: { [Op.iLike]: `%${query}%` } },
          { name: { [Op.iLike]: `%${query}%` } },
          { phone: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(cards);
  } catch (error) {
    res.status(500).send(error.message);
  }
};