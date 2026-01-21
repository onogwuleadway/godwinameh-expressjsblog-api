const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      params: req.params,
      query: req.query
    });
    next();
  } catch (error) {
    res.status(400).json({
      message: error.errors.map((err) => err.message)
    });
  }
};

export default validate;
