"use client";

import Cookies from "js-cookie";

const ACCESS_TOKEN_KEY = "access_token";

export const tokenService = {
  getToken(): string | null {
    if (typeof window === "undefined") return null;
    return Cookies.get(ACCESS_TOKEN_KEY) ?? null;
  },

  setToken(token: string, options?: Cookies.CookieAttributes) {
    Cookies.set(ACCESS_TOKEN_KEY, token, {
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      ...options,
    });
  },

  clearToken() {
    Cookies.remove(ACCESS_TOKEN_KEY, { path: "/" });
  },
};
