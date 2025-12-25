const Joi = require("joi");

const regionValidation = (regionValidation) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required()
  });

  return schema.validate(regionValidation);
};

module.exports = { regionValidation };