import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { config } from "./config/env.js";
import router from "./routes/index.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { errorTracker } from "./middleware/errorTracker.js";

const app = express();

// Basic rate limiter to guard auth and API abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500, // generous for app use; adjust per environment
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);
app.use(helmet());
app.use(limiter);
// Pino HTTP request logging
app.use(requestLogger);
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ success: true, message: "OK" });
});

app.use("/api", router);

app.use(notFound);
app.use(errorTracker);
app.use(errorHandler);

export default app;
