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

// Syncs an HttpOnly JWT cookie on our Express server using the verified Better-Auth session
export async function syncJwtCookie(): Promise<boolean> {
  try {
    const res = await fetch("/api/jwt", {
      method: "POST",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Clears the HttpOnly JWT cookie on logout
export async function clearJwtCookie(): Promise<void> {
  try {
    await fetch("/api/logout", {
      method: "POST",
      credentials: "include",
    });
  } catch {
    // Best-effort cookie cleanup
  }
}
