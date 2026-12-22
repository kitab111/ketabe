import crypto from 'node:crypto';
import { v4 as generateUuid } from 'uuid';
import { environment } from '../config/environment';
import { ApplicationError } from '../types/api';
import { AdminSession } from '../types/auth';

function comparePasswordsSafely(candidatePassword: string, expectedPassword: string): boolean {
  const candidateBuffer = Buffer.from(candidatePassword, 'utf8');
  const expectedBuffer = Buffer.from(expectedPassword, 'utf8');

  if (candidateBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(candidateBuffer, expectedBuffer);
}

export class AuthService {
  private readonly activeSessions: Map<string, AdminSession>;

  public constructor() {
    this.activeSessions = new Map<string, AdminSession>();
  }

  public createAdminSession(password: string): AdminSession {
    if (!comparePasswordsSafely(password, environment.adminPassword)) {
      throw new ApplicationError('Invalid admin password.', 401);
    }

    const createdAtMs = Date.now();
    const expiresAtMs = createdAtMs + environment.sessionTtlMs;
    const session: AdminSession = {
      id: generateUuid(),
      createdAt: new Date(createdAtMs).toISOString(),
      expiresAt: new Date(expiresAtMs).toISOString()
    };

    this.activeSessions.set(session.id, session);
    return { ...session };
  }

  public findValidSession(sessionToken: string | null): AdminSession | null {
    if (!sessionToken) {
      return null;
    }

    const session = this.activeSessions.get(sessionToken);
    if (!session) {
      return null;
    }

    const isExpired = Date.now() >= new Date(session.expiresAt).getTime();
    if (isExpired) {
      this.activeSessions.delete(sessionToken);
      return null;
    }

    return { ...session };
  }

  public isSessionValid(sessionToken: string | null): boolean {
    return this.findValidSession(sessionToken) !== null;
  }

  public revokeSession(sessionToken: string | null): void {
    if (sessionToken) {
      this.activeSessions.delete(sessionToken);
    }
  }
}
