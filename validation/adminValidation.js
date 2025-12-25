const Joi = require("joi");

const validateAdmin = (admin) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    login: Joi.string().min(4).max(30).required(),
    hashed_password: Joi.string().min(6).required(),
    is_active: Joi.boolean().default(true),
    is_creator: Joi.boolean().default(false),
    hashed_refresh_token: Joi.string().allow(null, "")
  });

  return schema.validate(admin);
};

module.exports = { validateAdmin };