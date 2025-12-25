const Joi = require("joi");

const validateDistrict = (district) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    regionId: Joi.number().integer().required(),
  });

  return schema.validate(district);
};

module.exports = { validateDistrict };