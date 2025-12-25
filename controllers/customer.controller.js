const { Customer } = require("../models");
const { validateCustomer } = require("../validation/customerValidation");
const { Op } = require("sequelize");

exports.createCustoemr = async (req, res) => {
  console.log("BODY 👉", req.body);
  const { error } = validateCustomer(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const existingcustomer = await Customer.findOne({
      where: { last_name: req.body.last_name },
    });

    if (existingcustomer) {
      return res.status(400).send("Name already exists");
    }

    const Customeer = await Customer.create(req.body);

    return res.status(201).json({
      message: "Customeer created successfully",
      Customeer,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.status(200).send(customers);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).send("Customer not found");
    }

    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.updateCustomer = async (req, res) => {
  const { error } = validateCustomer(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).send("Customer not found");

    const updateData = { ...req.body };
    if (req.body.hashed_password) {
      updateData.hashed_password = req.body.hashed_password;
    }

    await customer.update(updateData);
    res.status(200).json({
      message: "Customer updated successfully",
      customer,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).send("Customer not found");

    const customerData = customer.toJSON();
    await customer.destroy();

    res.status(200).json({
      message: "Customer deleted successfully",
      deletedCustomer: customerData,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCustomer = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const customers = await Customer.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { phone: { [Op.iLike]: `%${query}%` } },
          { email: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(customers);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
