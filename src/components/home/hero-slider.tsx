"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    id: 1,
    badge: "Cinema & Commercial Production",
    headline: "Shoot Your Next Masterpiece in Pro Sound Stages",
    subtext:
      "Book acoustically treated sound stages, pre-lit cyclorama walls, and grip-ready film studios by the hour.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1600&q=85",
  },
  {
    id: 2,
    badge: "Broadcast & Audio Suites",
    headline: "Turnkey Podcast Lounges & Dolby Mixing Rooms",
    subtext:
      "Walk in with your SD card and record broadcast-grade audio with Shure SM7B rigs and 4K multi-cam setups.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=1600&q=85",
  },
  {
    id: 3,
    badge: "Natural Light & Editorial Lofts",
    headline: "Curated Daylight Photo Studios & Art Workshops",
    subtext:
      "Discover architectural lofts, editorial set builds, and creative spaces hosted by local studio owners.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600&q=85",
  },
];

export function HeroSlider() {
  return (
    <section className="relative w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-[520px] md:h-[600px] w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative flex h-full w-full items-center">
              <img
                src={slide.image}
                alt={slide.headline}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/30" />

              <div className="container relative z-10 mx-auto px-4">
                <div className="max-w-2xl space-y-5 text-white">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    <span>{slide.badge}</span>
                  </div>

                  <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
                    {slide.headline}
                  </h1>

                  <p className="text-base text-zinc-200 sm:text-lg leading-relaxed">
                    {slide.subtext}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button size="lg" asChild className="font-semibold">
                      <Link href="/studios">
                        Explore Studios
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      asChild
                      className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm"
                    >
                      <Link href="/add-studio">Host Your Space</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
