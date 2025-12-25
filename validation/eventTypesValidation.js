const Joi = require("joi");

const validateEventTypes = (event_type) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required()
  });

  return schema.validate(event_type);
};

module.exports = { validateEventTypes };