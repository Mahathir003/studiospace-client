"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Building2, AlertCircle, RotateCcw } from "lucide-react";
import { Studio } from "@/types";
import { HeroSlider } from "@/components/home/hero-slider";
import { CategorySection } from "@/components/home/category-section";
import { ExtraHomeSections } from "@/components/home/extra-sections";
import { StudioCard } from "@/components/studios/studio-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomePage() {
  const [featuredStudios, setFeaturedStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    let active = true;
    async function loadFeatured() {
      try {
        const res = await fetch("/api/studios?limit=6");
        if (!res.ok) {
          throw new Error("Unable to load featured studios right now.");
        }
        const data = await res.json();
        if (active) {
          setFeaturedStudios(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load featured studios right now.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadFeatured();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  return (
    <div>
      {/* 1. Hero Banner Slider */}
      <HeroSlider />

      {/* 2. Browse by Studio Categories */}
      <CategorySection />

      {/* 3. Featured Studios Section (Dynamic .limit(6)) */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Top Rated &amp; Newly Listed
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight">
              Featured Production Studios
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link href="/studios">
              View All Studios
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3 rounded-xl border p-4">
                <Skeleton className="aspect-[16/10] w-full rounded-lg" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-full" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 py-14 text-center px-4">
            <AlertCircle className="h-10 w-10 text-destructive" />
            <h3 className="mt-3 text-lg font-semibold">
              Failed to load studios
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              {error}
            </p>
            <Button onClick={handleRetry} variant="outline" className="mt-5">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          </div>
        ) : featuredStudios.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-16 text-center px-4">
            <Building2 className="h-12 w-12 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">
              No studios listed yet
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Be the first host to list a photography loft, sound stage, or
              podcast room on StudioSpace.
            </p>
            <Button asChild className="mt-6">
              <Link href="/add-studio">List Your Studio</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredStudios.map((studio) => (
              <StudioCard key={studio._id} studio={studio} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Extra Home Sections (How Booking Works + Host Guarantee) */}
      <ExtraHomeSections />
    </div>
  );
}
