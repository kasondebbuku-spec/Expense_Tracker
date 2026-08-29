const Joi = require('joi');

const loginSchema = Joi.object({
  username: Joi.string().trim().required(),
  password: Joi.string().required(),
});

const registerSchema = Joi.object({
  username:  Joi.string().alphanum().min(3).max(50).trim().required(),
  password:  Joi.string().min(8).max(128).required(),
  full_name: Joi.string().trim().max(100).required(),
});

module.exports = { loginSchema, registerSchema };
