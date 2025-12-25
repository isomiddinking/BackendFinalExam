const Joi = require("joi");

const validateCustomerCard = (card) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    name: Joi.string().min(2).required(),
    phone: Joi.string().pattern(/^\+?[0-9]{9,15}$/).required(),
    number: Joi.string().required(), 
    year: Joi.string().required(),
    month: Joi.string().required(),
    is_active: Joi.boolean(),
    is_main: Joi.boolean()
  });

  return schema.validate(card);
};

module.exports = {validateCustomerCard}