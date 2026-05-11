module.exports = (schema, property = "body") => (req, res, next) => {
  const data = req[property];
  const result = schema.safeParse(data);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.errors });
  }
  // use the parsed/coerced value
  req[property] = result.data;
  next();
};
