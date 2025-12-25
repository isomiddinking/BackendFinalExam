const Joi = require("joi");

const validatePaymentMethod = (paymentMethod) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required().messages({
      "string.empty": "To'lov usuli nomi bo'sh bo'lishi mumkin emas",
      "any.required": "To'lov usuli nomi kiritilishi shart"
    })
  });

  return schema.validate(paymentMethod);
};

module.exports = { validatePaymentMethod };