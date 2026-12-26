"use client";

import { useEffect, useState, Suspense, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  Building2,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import { Studio } from "@/types";
import { STUDIO_CATEGORIES } from "@/lib/constants";
import { StudioCard } from "@/components/studios/studio-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORIES = ["All", ...STUDIO_CATEGORIES];

function ExploreStudiosContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawCategory = searchParams.get("category");
  const selectedCategory =
    rawCategory && CATEGORIES.includes(rawCategory as (typeof CATEGORIES)[number])
      ? rawCategory
      : "All";

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudios() {
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== "All") {
          params.set("category", selectedCategory);
        }
        if (debouncedSearch) {
          params.set("search", debouncedSearch);
        }

        const res = await fetch(`/api/studios?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Could not load studios. Please try again.");
        }

        const data = await res.json();
        setStudios(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err: unknown) {
        if ((err as Error).name !== "AbortError") {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load studios. Please try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadStudios();
    return () => controller.abort();
  }, [selectedCategory, debouncedSearch, reloadKey]);

  const handleCategoryChange = (category: string) => {
    if (category === "All") {
      router.push("/studios");
    } else {
      router.push(`/studios?category=${encodeURIComponent(category)}`);
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setDebouncedSearch("");
    router.push("/studios");
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Production Marketplace
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Explore Creative Studios
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Filter sound stages, cyclorama lofts, podcast rooms, and recording
          suites by discipline or location.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="mr-1 h-4 w-4 text-muted-foreground" />
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by title or location..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Studio Grid */}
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
        <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 py-16 text-center px-4">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <h3 className="mt-3 text-xl font-bold">Something went wrong</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{error}</p>
          <Button onClick={handleRetry} variant="outline" className="mt-6">
            <RotateCcw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </div>
      ) : studios.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center px-4">
          <Building2 className="h-12 w-12 text-muted-foreground/60" />
          <h3 className="mt-4 text-xl font-bold">No matching studios found</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            We couldn&apos;t find any creative workspaces matching your current
            filter or search query.
          </p>
          <Button onClick={resetFilters} variant="outline" className="mt-6">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <StudioCard key={studio._id} studio={studio} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ExploreStudiosPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-12">Loading studios...</div>
      }
    >
      <ExploreStudiosContent />
    </Suspense>
  );
}
