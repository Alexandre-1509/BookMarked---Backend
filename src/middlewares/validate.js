export default (schema) => async (req, res, next) => {
  try {
    await schema.validateSync(req.body, { abortEarly: false, strict: true });
    return next();
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};
