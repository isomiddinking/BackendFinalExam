const Joi = require("joi");

const validateEvent = (event) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(255).required(),
    photo: Joi.string().allow(null, ""),
    start_date: Joi.date().iso().allow(null),
    start_time: Joi.string().required(),
    finish_date: Joi.date().iso().allow(null),
    finish_time: Joi.string().required(),
    info: Joi.string().allow(null, ""),
    event_type_id: Joi.number().integer().required(),
    human_category_id: Joi.number().integer().required(),
    venue_id: Joi.number().integer().required(),
    lang_id: Joi.number().integer().required(),
    release_date: Joi.date().iso().allow(null),
  });

  return schema.validate(event);
};

module.exports = { validateEvent };