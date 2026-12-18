export interface AuthSession {
  token: string;
  expiresAt: number;
}

export function createAuthSession(token: string): AuthSession {
  return {token, expiresAt: Date.now() + 3600_000};
}
