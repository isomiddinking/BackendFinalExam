const Joi = require("joi");

const validateCustomer = (customer) => {
  const schema = Joi.object({
    first_name: Joi.string().min(2).max(50).required(),
    last_name: Joi.string().min(2).max(50).required(),
    phone: Joi.string().pattern(/^\+?[0-9]{9,15}$/).required(),
    hashed_password: Joi.string().min(6).optional(), 
    email: Joi.string().email().optional(),
    birth_date: Joi.date().iso().optional(),
    gender: Joi.number().integer().min(1).max(2).optional(), 
    lang_id: Joi.number().integer().optional(),
  });

  return schema.validate(customer);
};

module.exports = { validateCustomer };