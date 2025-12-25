const { CustomerAddresses, Customer } = require("../models");
const { validateCustomerAddress } = require("../validation/customerAdressValidation");
const { Op } = require("sequelize");

exports.createCustomerAddress = async (req, res) => {
  const { error } = validateCustomerAddress(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const address = await CustomerAddresses.create(req.body);

    return res.status(201).json({
      message: "Customer address created successfully",
      address,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getCustomerAddresses = async (req, res) => {
  try {
    const addresses = await CustomerAddresses.findAll();
    res.status(200).send(addresses);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCustomerAddressById = async (req, res) => {
  try {
    const address = await CustomerAddresses.findByPk(req.params.id, {
        include: [{model: Customer, as: 'customer'}]
    });

    if (!address) return res.status(404).send("Address not found");

    res.status(200).send(address);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCustomerAddress = async (req, res) => {
  const { error } = validateCustomerAddress(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const address = await CustomerAddresses.findByPk(req.params.id);
    if (!address) return res.status(404).send("Address not found");

    await address.update(req.body);
    res.status(200).json({
      message: "Address updated successfully",
      address,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCustomerAddress = async (req, res) => {
  try {
    const address = await CustomerAddresses.findByPk(req.params.id);
    if (!address) return res.status(404).send("Address not found");

    const addressData = address.toJSON();
    await address.destroy();

    res.status(200).json({
      message: "Address deleted successfully",
      deletedAddress: addressData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCustomerAddress = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).send("Search query is required");
    }

    const addresses = await CustomerAddresses.findAll({
      where: {
        [Op.or]: [
          { street: { [Op.iLike]: `%${query}%` } },
          { name: { [Op.iLike]: `%${query}%` } },
          { info: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(addresses);
  } catch (error) {
    res.status(500).send(error.message);
  }
};