const Joi = require("joi");

const validateDeleveryMethod = (deleveryMethod) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required()
  });

  return schema.validate(deleveryMethod);
};

module.exports = { validateDeleveryMethod };