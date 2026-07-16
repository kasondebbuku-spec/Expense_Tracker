const Joi = require('joi');

const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

const registerSchema = Joi.object({
  username:  Joi.string().alphanum().min(3).max(50).required(),
  password:  Joi.string().min(8).required(),
  full_name: Joi.string().max(100).required(),
});

module.exports = { loginSchema, registerSchema };
