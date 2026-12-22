export interface AdminSession {
  id: string;
  createdAt: string;
  expiresAt: string;
}

export interface LoginInput {
  password: string;
}

export interface AuthStatusResponse {
  isAuthenticated: boolean;
  expiresAt: string | null;
}
