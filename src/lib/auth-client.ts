import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  fetchOptions: {
    credentials: "include",
  },
});

export const { signIn, signUp, signOut, useSession } = authClient;

// Syncs an HttpOnly JWT cookie on our Express server after Better-Auth login/register
export async function syncJwtCookie(email: string, name?: string) {
  await fetch("/api/jwt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, name }),
  });
}

// Clears the HttpOnly JWT cookie on logout
export async function clearJwtCookie() {
  await fetch("/api/logout", {
    method: "POST",
    credentials: "include",
  });
}
