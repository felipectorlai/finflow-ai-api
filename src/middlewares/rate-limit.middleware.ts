import { rateLimit } from "express-rate-limit";

const message = {
  message: "Too many attempts. Try again in a few minutes",
};

/** 10 failed logins per IP every 15 minutes. Successful logins don't count. */
export const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message,
});

/** Signup, refresh and logout: 30 requests per IP every 15 minutes. */
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message,
});
