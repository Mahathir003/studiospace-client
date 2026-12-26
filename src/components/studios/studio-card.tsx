import Link from "next/link";
import { MapPin, Star, Users } from "lucide-react";
import { Studio } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface StudioCardProps {
  studio: Studio;
  actionSlot?: React.ReactNode;
}

export function StudioCard({ studio, actionSlot }: StudioCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Uniform Image Aspect Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={
            studio.imageUrl ||
            "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80"
          }
          alt={studio.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-background/90 text-foreground backdrop-blur-sm hover:bg-background/95">
          {studio.category}
        </Badge>
        {actionSlot && (
          <div className="absolute right-3 top-3">{actionSlot}</div>
        )}
      </div>

      {/* Content */}
      <CardContent className="flex flex-1 flex-col justify-between space-y-3 p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-lg font-bold tracking-tight">
              {studio.title}
            </h3>
            {studio.rating > 0 && (
              <div className="flex shrink-0 items-center gap-1 rounded-md bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                <Star className="h-3.5 w-3.5 fill-current" />
                <span>{Number(studio.rating).toFixed(1)}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{studio.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t pt-3 text-sm">
          <div>
            <span className="text-lg font-bold text-foreground">
              ${studio.hourlyRate}
            </span>
            <span className="text-muted-foreground">/hr</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>Up to {studio.maxCapacity} crew</span>
          </div>
        </div>
      </CardContent>

      {/* Equal Footer CTA */}
      <CardFooter className="p-5 pt-0">
        <Button asChild className="w-full">
          <Link href={`/studios/${studio._id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
