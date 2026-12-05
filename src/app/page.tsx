"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { Studio } from "@/types";
import { HeroSlider } from "@/components/home/hero-slider";
import { CategorySection } from "@/components/home/category-section";
import { ExtraHomeSections } from "@/components/home/extra-sections";
import { StudioCard } from "@/components/studios/studio-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function HomePage() {
  const [featuredStudios, setFeaturedStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const res = await fetch(`${API_URL}/api/studios?limit=6`);
        if (res.ok) {
          const data = await res.json();
          setFeaturedStudios(data);
        }
      } catch (error) {
        console.error("Error loading featured studios:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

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
