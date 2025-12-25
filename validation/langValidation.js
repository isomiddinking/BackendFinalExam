const Joi = require("joi");

const validateLang = (lang) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required()
  });

  return schema.validate(lang);
};

module.exports = { validateLang };