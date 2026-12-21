// src/shared/middlewares/validate.js
const AppError = require('../utils/AppError');

// validate(schema) -> body | validate(schema, 'query') -> query string
const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    const errors = result.error.issues.map((i) => i.message);
    return next(new AppError('Validasi gagal', 422, errors));
  }

  Object.defineProperty(req, source, { value: result.data, writable: true, configurable: true, enumerable: true });
  next();
};

module.exports = validate;