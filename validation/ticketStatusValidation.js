const Joi = require("joi");

const validateTicket_statusMethod = (ticket_status) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required()
  });

  return schema.validate(ticket_status);
};

module.exports = { validateTicket_statusMethod };