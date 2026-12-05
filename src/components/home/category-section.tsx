import Link from "next/link";
import { Camera, Film, Mic, Music, Palette, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    name: "Photo Studios",
    description: "Cyclorama walls, strobe kits & daylight lofts",
    icon: Camera,
    count: "Editorial & Portrait",
  },
  {
    name: "Sound Stages",
    description: "Blackout stages, green screens & cinema rigs",
    icon: Film,
    count: "Film & Commercial",
  },
  {
    name: "Podcast Rooms",
    description: "Multi-mic desks, acoustic panels & 4K video",
    icon: Mic,
    count: "Audio & Video",
  },
  {
    name: "Music Suites",
    description: "Isolation booths, analog consoles & live rooms",
    icon: Music,
    count: "Tracking & Mixing",
  },
  {
    name: "Art Workshops",
    description: "Open-plan maker spaces, kilns & gallery walls",
    icon: Palette,
    count: "Craft & Exhibits",
  },
];

export function CategorySection() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Curated Environments
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">
            Browse by Studio Category
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          Select a discipline below to filter production spaces tailored to your
          technical specs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.name}
              href={`/studios?category=${encodeURIComponent(cat.name)}`}
              className="group"
            >
              <Card className="h-full border-border/60 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-md">
                <CardContent className="flex h-full flex-col justify-between p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs font-medium text-primary">
                      {cat.count}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
