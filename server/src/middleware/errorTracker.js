import { logger } from "../utils/logger.js";

// Placeholder for external error tracking (e.g., Sentry/Rollbar).
// Wrap this middleware to send errors to the provider when NODE_ENV=production.
export const errorTracker = (err, req, res, next) => {
  if (process.env.NODE_ENV === "production") {
    // Example: Sentry.captureException(err);
  }
  logger.error(
    {
      err,
      route: req.originalUrl,
      method: req.method,
      user: req.user?.id,
    },
    err.message
  );
  next(err);
};
