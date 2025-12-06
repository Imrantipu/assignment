import pinoHttp from "pino-http";
import { logger } from "../utils/logger.js";

export const requestLogger = pinoHttp({
  logger,
  customProps: (req) => ({
    route: req.originalUrl,
    method: req.method,
  }),
});
