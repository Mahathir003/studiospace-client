"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession, syncJwtCookie } from "@/lib/auth-client";
import { Loader2 } from "lucide-react";

function PrivateRouteFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-sm text-muted-foreground">
        Verifying studio session...
      </p>
    </div>
  );
}

function PrivateRouteInner({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [syncedEmail, setSyncedEmail] = useState<string | null>(null);

  const userEmail = session?.user?.email ?? null;

  useEffect(() => {
    if (isPending) return;

    if (!userEmail) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    let active = true;
    syncJwtCookie().then(() => {
      if (active) {
        setSyncedEmail(userEmail);
      }
    });

    return () => {
      active = false;
    };
  }, [isPending, userEmail, router, pathname]);

  if (isPending || !userEmail || syncedEmail !== userEmail) {
    return <PrivateRouteFallback />;
  }

  return <>{children}</>;
}

export function PrivateRoute({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<PrivateRouteFallback />}>
      <PrivateRouteInner>{children}</PrivateRouteInner>
    </Suspense>
  );
}
