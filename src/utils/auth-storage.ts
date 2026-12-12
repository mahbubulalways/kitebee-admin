import { jwtDecode } from "jwt-decode";

const ACCESS_TOKEN_KEY = "token";

export interface AuthUser {
  userId: string;
  role: string;
}

interface JwtPayload extends AuthUser {
  iat?: number;
  exp?: number;
}

export const setAccessToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
};

export const getAccessToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const removeAccessToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
};

export const decodeToken = (token?: string): JwtPayload | null => {
  try {
    const accessToken = token ?? getAccessToken();
    if (!accessToken) return null;

    return jwtDecode<JwtPayload>(accessToken);
  } catch {
    return null;
  }
};

export const isTokenExpired = (): boolean => {
  const decoded = decodeToken();

  if (!decoded?.exp) return true;

  return decoded.exp * 1000 <= Date.now();
};

export const isLoggedIn = (): boolean => {
  return !!getAccessToken() && !isTokenExpired();
};

export const getCurrentUser = (): AuthUser | null => {
  if (!isLoggedIn()) return null;

  const decoded = decodeToken();

  if (!decoded?.userId || !decoded?.role) return null;

  return {
    userId: decoded.userId,
    role: decoded.role,
  };
};

export const logout = (): void => {
  removeAccessToken();
};

// Check authentication and return remaining token time
export const checkAuth = (): number | null => {
  const token = getAccessToken();
  if (!token) return null;
  const decoded = decodeToken(token);

  if (!decoded?.exp) {
    logout();
    return null;
  }
  const remainingTime = decoded.exp * 1000 - Date.now();
  if (remainingTime <= 0) {
    logout();
    return null;
  }

  return remainingTime;
};
