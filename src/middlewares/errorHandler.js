import { ApiError } from "../utils/ApiError.js";

function normalizeError(err) {
  if (err instanceof ApiError) {
    return err;
  }

  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return new ApiError(400, "Validation failed", errors);
  }

  if (err.name === "CastError") {
    return new ApiError(400, `Invalid ${err.path}`);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    return new ApiError(409, `${field} already exists`);
  }

  if (err.type === "entity.parse.failed") {
    return new ApiError(400, "Invalid JSON in request body");
  }

  return err;
}


export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const error = normalizeError(err);
  const statusCode = error.statusCode || 500;
  const isServerError = statusCode >= 500;

  if (isServerError) {
    console.error(err);
  }

  const message =
    isServerError && process.env.NODE_ENV === "production"
      ? "Internal server error"
      : error.message;

  res.status(statusCode).json({
    success: false,
    message,
    ...(error.errors && { errors: error.errors }),
  });
}
