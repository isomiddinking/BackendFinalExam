const Joi = require("joi");

const ValidateSeatTypes = (SeatTypes) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required()
  });

  return schema.validate(SeatTypes);
};

module.exports = { ValidateSeatTypes };