"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Building2, RotateCcw } from "lucide-react";
import { Studio } from "@/types";
import { StudioCard } from "@/components/studios/studio-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORIES = [
  "All",
  "Photo Studios",
  "Sound Stages",
  "Podcast Rooms",
  "Music Suites",
  "Art Workshops",
];

function ExploreStudiosContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState("");
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchStudios() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== "All") {
          params.set("category", selectedCategory);
        }
        if (searchTerm.trim()) {
          params.set("search", searchTerm.trim());
        }

        const res = await fetch(`${API_URL}/api/studios?${params.toString()}`, {
          signal: controller.signal,
        });

        if (res.ok) {
          const data = await res.json();
          setStudios(data);
        }
      } catch (error: unknown) {
        if ((error as Error).name !== "AbortError") {
          console.error("Failed to fetch studios:", error);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchStudios();
    return () => controller.abort();
  }, [selectedCategory, searchTerm]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === "All") {
      router.push("/studios");
    } else {
      router.push(`/studios?category=${encodeURIComponent(category)}`);
    }
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchTerm("");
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
