import dotenv from 'dotenv';

dotenv.config();

export interface EnvironmentConfig {
  port: number;
  nodeEnvironment: string;
  isProduction: boolean;
  allowedOrigins: string[];
  adminPassword: string;
  sessionCookieName: string;
  sessionTtlMs: number;
  rateLimitWindowMs: number;
  generalRateLimitMax: number;
  authRateLimitMax: number;
  writeRateLimitMax: number;
  publicSubmissionRateLimitMax: number;
  databaseUrl: string;
}

function parsePositiveInteger(rawValue: string | undefined, fallbackValue: number): number {
  const parsedValue = Number.parseInt(rawValue ?? '', 10);
  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : fallbackValue;
}

function parseAllowedOrigins(rawValue: string | undefined): string[] {
  const fallbackOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];
  if (!rawValue || rawValue.trim() === '') {
    return fallbackOrigins;
  }

  return rawValue
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
}

const nodeEnvironment = process.env.NODE_ENV ?? 'development';
const sessionTtlHours = parsePositiveInteger(process.env.SESSION_TTL_HOURS, 12);

export const environment: EnvironmentConfig = {
  port: parsePositiveInteger(process.env.PORT, 4000),
  nodeEnvironment,
  isProduction: nodeEnvironment === 'production',
  allowedOrigins: parseAllowedOrigins(process.env.ALLOWED_ORIGINS),
  adminPassword: process.env.ADMIN_PASSWORD ?? 'ketabi2026',
  sessionCookieName: process.env.SESSION_COOKIE_NAME ?? 'ketabi_admin_session',
  sessionTtlMs: sessionTtlHours * 60 * 60 * 1000,
  rateLimitWindowMs: parsePositiveInteger(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
  generalRateLimitMax: parsePositiveInteger(process.env.GENERAL_RATE_LIMIT_MAX, 120),
  authRateLimitMax: parsePositiveInteger(process.env.AUTH_RATE_LIMIT_MAX, 10),
  writeRateLimitMax: parsePositiveInteger(process.env.WRITE_RATE_LIMIT_MAX, 30),
  publicSubmissionRateLimitMax: parsePositiveInteger(process.env.PUBLIC_SUBMISSION_RATE_LIMIT_MAX, 15),
  databaseUrl: process.env.DATABASE_URL ?? ''
};
