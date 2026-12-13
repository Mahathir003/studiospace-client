import { createAuthClient } from "better-auth/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const authClient = createAuthClient({
  baseURL: API_URL,
  fetchOptions: {
    credentials: "include",
  },
});

export const { signIn, signUp, signOut, useSession } = authClient;

// Syncs an HttpOnly JWT cookie on our Express server after Better-Auth login/register
export async function syncJwtCookie(email: string, name?: string) {
  await fetch(`${API_URL}/api/jwt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, name }),
  });
}

// Clears the HttpOnly JWT cookie on logout
export async function clearJwtCookie() {
  await fetch(`${API_URL}/api/logout`, {
    method: "POST",
    credentials: "include",
  });
}
