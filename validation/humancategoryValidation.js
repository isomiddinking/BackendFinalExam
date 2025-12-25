const Joi = require("joi");

const validateHumanCategory = (category) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    start_age: Joi.number().integer().min(0).required(),
    finish_age: Joi.number().integer().min(0).required(),
    gender: Joi.string().valid('male', 'female').required(),
  });

  return schema.validate(category);
};

module.exports = { validateHumanCategory };