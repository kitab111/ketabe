export interface AdminLoginPayload {
  password: string;
}

export interface AuthStatus {
  isAuthenticated: boolean;
  expiresAt: string | null;
}
