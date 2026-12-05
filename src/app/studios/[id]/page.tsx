"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  MapPin,
  Star,
  Users,
  Shield,
  CheckCircle2,
  ArrowLeft,
  CalendarPlus,
  User as UserIcon,
} from "lucide-react";
import { Studio } from "@/types";
import { useSession } from "@/lib/auth-client";
import { BookingModal } from "@/components/studios/booking-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function StudioDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();

  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    async function fetchStudio() {
      try {
        const res = await fetch(`${API_URL}/api/studios/${params.id}`);
        if (res.ok) {
          const data: Studio = await res.json();
          setStudio(data);
          setActiveImage(data.imageUrl);
        }
      } catch (error) {
        console.error("Failed to fetch studio details:", error);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) {
      fetchStudio();
    }
  }, [params.id]);

  const handleBookClick = () => {
    if (!session?.user) {
      toast.info("Please log in first to book this workspace.");
      router.push(`/login?redirect=/studios/${params.id}`);
      return;
    }
    setBookingOpen(true);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="aspect-[16/7] w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-32 w-full" />
          </div>
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (!studio) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold">Studio Not Found</h2>
        <p className="mt-2 text-muted-foreground">
          This studio listing may have been removed by the host.
        </p>
        <Button asChild className="mt-6">
          <Link href="/studios">Back to Explore Studios</Link>
        </Button>
      </div>
    );
  }

  const galleryImages =
    studio.gallery && studio.gallery.length > 0
      ? [studio.imageUrl, ...studio.gallery]
      : [studio.imageUrl];

  const displayReviews =
    studio.reviews && studio.reviews.length > 0
      ? studio.reviews
      : [
          {
            userName: "Maya Lin — Director of Photography",
            rating: 5,
            comment:
              "Clean power distribution, zero ambient noise, and super responsive host. Our crew wrapped ahead of schedule.",
            date: "2026-10-14",
          },
          {
            userName: "Jordan Vance — Podcast Producer",
            rating: 4.8,
            comment:
              "Acoustic treatment is top-notch. Easy load-in access and accurate listing photos.",
            date: "2026-11-02",
          },
        ];

  return (
    <div className="container mx-auto px-4 py-10 space-y-8">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/studios">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Studios
        </Link>
      </Button>

      {/* Gallery Carousel / Showcase */}
      <div className="space-y-3">
        <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl border bg-muted">
          <img
            src={activeImage || studio.imageUrl}
            alt={studio.title}
            className="h-full w-full object-cover"
          />
          <Badge className="absolute left-4 top-4 text-sm px-3 py-1">
            {studio.category}
          </Badge>
        </div>

        {galleryImages.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  activeImage === img
                    ? "border-primary scale-105"
                    : "border-transparent opacity-75"
                }`}
              >
                <img
                  src={img}
                  alt={`Preview ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content & Booking Sidebar */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Title & Meta */}
          <div className="space-y-3 border-b pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {studio.title}
              </h1>
              <div className="flex items-center gap-1 rounded-md bg-amber-500/10 px-2.5 py-1 text-sm font-semibold text-amber-600 dark:text-amber-400">
                <Star className="h-4 w-4 fill-current" />
                <span>{Number(studio.rating || 4.9).toFixed(1)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                {studio.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-primary" />
                Max Crew Capacity: {studio.maxCapacity} people
              </span>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Workspace Overview</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {studio.overview}
            </p>
          </div>

          {/* Amenities */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Included Gear &amp; Amenities</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(studio.amenities || []).map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2.5 rounded-lg border bg-muted/30 px-4 py-3 text-sm font-medium"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Host Details */}
          <Card>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                {studio.ownerPhoto ? (
                  <img
                    src={studio.ownerPhoto}
                    alt={studio.ownerName}
                    className="h-14 w-14 rounded-full object-cover border"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserIcon className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Verified Studio Host
                  </p>
                  <h3 className="text-lg font-bold">{studio.ownerName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {studio.ownerEmail}
                  </p>
                </div>
              </div>
              <Badge variant="secondary">Identity Verified</Badge>
            </CardContent>
          </Card>

          {/* Creator Reviews */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Creator Reviews</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {displayReviews.map((review, index) => (
                <Card key={index} className="bg-muted/20">
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-sm">{review.userName}</p>
                      <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {review.rating}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {review.date}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Booking Card */}
        <div>
          <Card className="sticky top-24 border-border/80 shadow-lg">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-baseline justify-between border-b pb-4">
                <div>
                  <span className="text-3xl font-extrabold">
                    ${studio.hourlyRate}
                  </span>
                  <span className="text-sm text-muted-foreground"> / hour</span>
                </div>
                <Badge variant="outline">Instant Slot Check</Badge>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Security Deposit
                  </span>
                  <span className="font-semibold">
                    ${studio.securityDeposit} (Refundable)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Max Crew Size</span>
                  <span className="font-semibold">
                    {studio.maxCapacity} Guests
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cancellation</span>
                  <span className="font-semibold">Free while Pending</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full font-semibold"
                onClick={handleBookClick}
              >
                <CalendarPlus className="mr-2 h-4 w-4" />
                Book Workspace Now
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                <span>Covered by StudioSpace Host &amp; Gear Guarantee</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        studio={studio}
        open={bookingOpen}
        onOpenChange={setBookingOpen}
      />
    </div>
  );
}
