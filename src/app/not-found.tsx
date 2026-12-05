import Link from "next/link";
import { CameraOff, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
        <CameraOff className="h-12 w-12" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        404 — Scene Not Found
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
        Cut! This set doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The studio or production page you&apos;re looking for has been wrapped,
        moved, or never existed.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">
          <Home className="mr-2 h-4 w-4" />
          Return to Home
        </Link>
      </Button>
    </div>
  );
}
