import "dotenv/config";

const isProduction = process.env.NODE_ENV === "production";

const REQUIRED = ["DATABASE_URL", "JWT_SECRET", "REFRESH_TOKEN_SECRET"];

const missing = REQUIRED.filter((name) => !process.env[name]);

if (missing.length) {
  throw new Error(
    `Missing environment variables: ${missing.join(", ")}`,
  );
}

if (isProduction) {
  const weak = ["JWT_SECRET", "REFRESH_TOKEN_SECRET"].filter(
    (name) => (process.env[name] ?? "").length < 32,
  );

  if (weak.length) {
    throw new Error(
      `${weak.join(", ")} must be at least 32 characters in production`,
    );
  }
}

const DEFAULT_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:5173",
];

/** Comma-separated list, e.g. "https://finflow.pages.dev,http://localhost:3000". */
const corsOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",")
      .map((origin) => origin.trim().replace(/\/$/, ""))
      .filter(Boolean)
  : DEFAULT_ORIGINS;

export const env = {
  isProduction,
  port: Number(process.env.PORT) || 3333,
  corsOrigins,
  /** Set ALLOW_SIGNUP=false after creating your account to close public signup. */
  allowSignup: process.env.ALLOW_SIGNUP !== "false",
  /** Swagger UI is on by default in development and off in production. */
  enableDocs: process.env.ENABLE_DOCS
    ? process.env.ENABLE_DOCS === "true"
    : !isProduction,
};
