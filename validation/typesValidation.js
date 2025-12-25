const Joi = require("joi");

const validateTypes = (validateTypes) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required()
  });

  return schema.validate(validateTypes);
};

module.exports = { validateTypes };