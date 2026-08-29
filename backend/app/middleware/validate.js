const { AppError } = require('./errorHandler');

const runSchema = (schema, payload, assign) => (req, _res, next) => {
  const { error, value } = schema.validate(payload(req), {
    abortEarly: false,
    stripUnknown: true,
  });
  if (error) {
    const message = error.details.map((d) => d.message).join('; ');
    return next(new AppError(message, 400));
  }
  assign(req, value);
  next();
};

const validate = (schema) =>
  runSchema(schema, (req) => req.body, (req, value) => { req.body = value; });

const validateQuery = (schema) =>
  runSchema(schema, (req) => req.query, (req, value) => { req.query = value; });

const validateParams = (schema) =>
  runSchema(schema, (req) => req.params, (req, value) => { req.params = value; });

module.exports = { validate, validateQuery, validateParams };
