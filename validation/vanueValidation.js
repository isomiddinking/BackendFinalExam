const Joi = require("joi");

const validateVenue = (venue) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(255).required(),
    address: Joi.string().allow(null, ""),
    location: Joi.string().allow(null, ""),
    site: Joi.string().allow(null, ""),
    phone: Joi.string().allow(null, ""),
    schema: Joi.string().allow(null, ""),
    regionId: Joi.number().integer().allow(null),
    districtId: Joi.number().integer().allow(null),
  });

  return schema.validate(venue);
};

module.exports = { validateVenue };