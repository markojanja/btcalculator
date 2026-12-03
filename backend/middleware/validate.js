export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");

    const err = new Error(message || "Validation failed.");
    err.status = 400;

    err.details = result.error.issues;
    return next(err);
  }
  req.body = result.data;
  next();
};
