"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Calendar,
  Clock,
  MapPin,
  XCircle,
  Loader2,
  CalendarX2,
  Compass,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { Booking } from "@/types";
import { PrivateRoute } from "@/components/auth/private-route";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function getStatusBadgeVariant(status: Booking["status"]) {
  switch (status) {
    case "Confirmed":
      return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30";
    case "Completed":
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30";
    case "Cancelled":
      return "bg-destructive/15 text-destructive border-destructive/30";
    default:
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30";
  }
}

function MyBookingsContent() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    let active = true;
    async function loadBookings() {
      try {
        const res = await fetch("/api/bookings", { credentials: "include" });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || "Failed to load your bookings.");
        }
        const data = await res.json();
        if (active) {
          setBookings(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load your bookings.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadBookings();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);

    try {
      const res = await fetch(`/api/bookings/${cancelTarget._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: "Cancelled" }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.message || "Failed to cancel booking.");
        setCancelling(false);
        return;
      }

      setBookings((prev) =>
        prev.map((b) =>
          b._id === cancelTarget._id ? { ...b, status: "Cancelled" } : b,
        ),
      );
      toast.success("Booking cancelled.");
      setCancelTarget(null);
    } catch {
      toast.error("Network error while cancelling booking.");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Production Schedule
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            My Bookings
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your upcoming studio reservations, shoot windows, and slot
            statuses.
          </p>
        </div>

        <Button asChild>
          <Link href="/studios">
            <Compass className="mr-2 h-4 w-4" />
            Book Another Studio
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-44 w-full rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 py-16 text-center px-4">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <h3 className="mt-3 text-xl font-bold">Could not load bookings</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{error}</p>
          <Button onClick={handleRetry} variant="outline" className="mt-6">
            <RotateCcw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center px-4">
          <CalendarX2 className="h-12 w-12 text-muted-foreground/60" />
          <h3 className="mt-4 text-xl font-bold">No studio reservations yet</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Explore photography lofts, sound stages, and podcast suites to
            schedule your next shoot.
          </p>
          <Button asChild className="mt-6">
            <Link href="/studios">Explore Studios</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {bookings.map((booking) => (
            <Card
              key={booking._id}
              className="overflow-hidden border-border/60"
            >
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  <img
                    src={
                      booking.studioImage ||
                      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80"
                    }
                    alt={booking.studioTitle}
                    className="h-44 w-full sm:h-auto sm:w-44 object-cover shrink-0"
                  />
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/studios/${booking.studioId}`}
                          className="font-bold text-lg hover:text-primary line-clamp-1"
                        >
                          {booking.studioTitle}
                        </Link>
                        <Badge
                          variant="outline"
                          className={getStatusBadgeVariant(booking.status)}
                        >
                          {booking.status}
                        </Badge>
                      </div>

                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="line-clamp-1">
                          {booking.studioLocation}
                        </span>
                      </p>

                      <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium">
                        <span className="flex items-center gap-1 rounded-md bg-muted px-2.5 py-1">
                          <Calendar className="h-3.5 w-3.5 text-primary" />
                          {booking.date}
                        </span>
                        <span className="flex items-center gap-1 rounded-md bg-muted px-2.5 py-1">
                          <Clock className="h-3.5 w-3.5 text-primary" />
                          {booking.startTime} – {booking.endTime} (
                          {booking.totalHours}h)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t pt-3">
                      <div>
                        <span className="text-xs text-muted-foreground">
                          Total:{" "}
                        </span>
                        <span className="text-base font-bold">
                          ${booking.totalCost}
                        </span>
                      </div>

                      {booking.status === "Pending" && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setCancelTarget(booking)}
                        >
                          <XCircle className="mr-1.5 h-3.5 w-3.5" />
                          Cancel Booking
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Cancel Booking Confirmation Modal */}
      <Dialog
        open={Boolean(cancelTarget)}
        onOpenChange={(open) => !open && setCancelTarget(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Cancel Studio Reservation?</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your pending reservation at{" "}
              <span className="font-semibold text-foreground">
                {cancelTarget?.studioTitle}
              </span>{" "}
              on {cancelTarget?.date}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCancelTarget(null)}
              disabled={cancelling}
            >
              Keep Booking
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmCancel}
              disabled={cancelling}
            >
              {cancelling ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Cancelling...
                </>
              ) : (
                "Yes, Cancel Booking"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <PrivateRoute>
      <MyBookingsContent />
    </PrivateRoute>
  );
}
