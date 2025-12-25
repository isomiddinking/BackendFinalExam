const Joi = require("joi");

const validateCustomerAddress = (address) => {
  const schema = Joi.object({
    customer_id: Joi.number().integer().required(),
    name: Joi.string().min(2).max(100).required(),
    region_id: Joi.number().integer().required(),
    district_id: Joi.number().integer().required(),
    street: Joi.string().min(2).required(),
    house: Joi.string().required(),
    flat: Joi.number().integer().allow(null),
    location: Joi.string().allow(null, ""),
    post_index: Joi.string().max(10).allow(null, ""),
    info: Joi.string().max(500).allow(null, "")
  });

  return schema.validate(address);
};

module.exports = { validateCustomerAddress };