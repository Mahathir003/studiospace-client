"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  PlusCircle,
  Pencil,
  Trash2,
  MapPin,
  Building2,
  Loader2,
  ExternalLink,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  Inbox,
} from "lucide-react";
import { Booking, Studio } from "@/types";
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

function getBookingStatusStyle(status: Booking["status"]) {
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

function MyListingsContent() {
  const [activeTab, setActiveTab] = useState<"listings" | "requests">(
    "listings",
  );
  const [studios, setStudios] = useState<Studio[]>([]);
  const [requests, setRequests] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<Studio | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [updatingBookingId, setUpdatingBookingId] = useState<string | null>(
    null,
  );

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    let active = true;
    async function loadHostData() {
      try {
        const [studiosRes, bookingsRes] = await Promise.all([
          fetch("/api/studios/mine", { credentials: "include" }),
          fetch("/api/bookings/incoming", { credentials: "include" }),
        ]);

        if (!studiosRes.ok) {
          const data = await studiosRes.json().catch(() => ({}));
          throw new Error(
            data.message || "Failed to fetch your studio listings.",
          );
        }
        const studiosData = await studiosRes.json();
        if (active) {
          setStudios(Array.isArray(studiosData) ? studiosData : []);
          setError(null);
        }

        if (bookingsRes.ok) {
          const bookingsData = await bookingsRes.json();
          if (active) {
            setRequests(Array.isArray(bookingsData) ? bookingsData : []);
          }
        } else if (active) {
          const data = await bookingsRes.json().catch(() => ({}));
          toast.error(data.message || "Could not load booking requests.");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load your host dashboard.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadHostData();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/studios/${deleteTarget._id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.message || "Failed to delete studio.");
        setDeleting(false);
        return;
      }

      setStudios((prev) =>
        prev.filter((item) => item._id !== deleteTarget._id),
      );
      toast.success("Studio listing deleted successfully.");
      setDeleteTarget(null);
    } catch {
      toast.error("Network error while deleting studio.");
    } finally {
      setDeleting(false);
    }
  };

  const handleBookingStatus = async (
    bookingId: string,
    status: Booking["status"],
  ) => {
    setUpdatingBookingId(bookingId);
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.message || "Could not update booking status.");
        return;
      }
      setRequests((prev) =>
        prev.map((item) =>
          item._id === bookingId ? { ...item, status } : item,
        ),
      );
      toast.success(`Booking marked as ${status}.`);
    } catch {
      toast.error("Network error while updating booking status.");
    } finally {
      setUpdatingBookingId(null);
    }
  };

  const pendingCount = requests.filter((r) => r.status === "Pending").length;

  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Host Dashboard
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Manage Studios &amp; Requests
          </h1>
          <p className="text-sm text-muted-foreground">
            Update pricing and specs, or confirm incoming creator booking
            requests.
          </p>
        </div>

        <Button asChild>
          <Link href="/add-studio">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Studio
          </Link>
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b pb-3">
        <Button
          variant={activeTab === "listings" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("listings")}
        >
          <Building2 className="mr-2 h-4 w-4" />
          My Listings ({studios.length})
        </Button>
        <Button
          variant={activeTab === "requests" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("requests")}
        >
          <Inbox className="mr-2 h-4 w-4" />
          Booking Requests ({requests.length})
          {pendingCount > 0 && (
            <Badge
              variant="secondary"
              className="ml-2 bg-amber-500/20 text-amber-600 dark:text-amber-400"
            >
              {pendingCount} pending
            </Badge>
          )}
        </Button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton key={idx} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 py-16 text-center px-4">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <h3 className="mt-3 text-xl font-bold">
            Could not load host dashboard
          </h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{error}</p>
          <Button onClick={handleRetry} variant="outline" className="mt-6">
            <RotateCcw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </div>
      ) : activeTab === "listings" ? (
        studios.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center px-4">
            <Building2 className="h-12 w-12 text-muted-foreground/60" />
            <h3 className="mt-4 text-xl font-bold">
              You haven&apos;t listed any studios yet
            </h3>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Turn your idle photography loft, podcast room, or music suite into
              hourly production income.
            </p>
            <Button asChild className="mt-6">
              <Link href="/add-studio">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create First Listing
              </Link>
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Studio</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Rate</th>
                  <th className="px-6 py-4">Capacity</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {studios.map((studio) => (
                  <tr
                    key={studio._id}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={studio.imageUrl}
                          alt={studio.title}
                          className="h-14 w-20 rounded-lg object-cover border shrink-0"
                        />
                        <div>
                          <Link
                            href={`/studios/${studio._id}`}
                            className="font-semibold hover:text-primary inline-flex items-center gap-1"
                          >
                            {studio.title}
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                          <p className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                            <MapPin className="h-3 w-3" />
                            {studio.location}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="secondary">{studio.category}</Badge>
                    </td>
                    <td className="px-6 py-4 font-bold">
                      ${studio.hourlyRate}/hr
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {studio.maxCapacity} crew
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/studios/edit/${studio._id}`}>
                            <Pencil className="mr-1.5 h-3.5 w-3.5" />
                            Update
                          </Link>
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setDeleteTarget(studio)}
                        >
                          <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : requests.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center px-4">
          <Inbox className="h-12 w-12 text-muted-foreground/60" />
          <h3 className="mt-4 text-xl font-bold">No booking requests yet</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            When creators request to book your listed studios, you can confirm,
            complete, or decline them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {requests.map((booking) => {
            const isBusy = updatingBookingId === booking._id;
            return (
              <Card key={booking._id} className="border-border/60">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/studios/${booking.studioId}`}
                        className="font-bold text-lg hover:text-primary line-clamp-1"
                      >
                        {booking.studioTitle}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Requested by{" "}
                        <span className="font-medium text-foreground">
                          {booking.userName}
                        </span>{" "}
                        ({booking.userEmail})
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={getBookingStatusStyle(booking.status)}
                    >
                      {booking.status}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs font-medium">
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

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                    <span className="text-base font-bold">
                      ${booking.totalCost}
                    </span>
                    <div className="flex items-center gap-2">
                      {booking.status === "Pending" && (
                        <>
                          <Button
                            size="sm"
                            disabled={isBusy}
                            onClick={() =>
                              handleBookingStatus(booking._id, "Confirmed")
                            }
                          >
                            {isBusy ? (
                              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                            )}
                            Confirm
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            disabled={isBusy}
                            onClick={() =>
                              handleBookingStatus(booking._id, "Cancelled")
                            }
                          >
                            <XCircle className="mr-1.5 h-3.5 w-3.5" />
                            Decline
                          </Button>
                        </>
                      )}
                      {booking.status === "Confirmed" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isBusy}
                            onClick={() =>
                              handleBookingStatus(booking._id, "Completed")
                            }
                          >
                            Mark Completed
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            disabled={isBusy}
                            onClick={() =>
                              handleBookingStatus(booking._id, "Cancelled")
                            }
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Studio Listing?</DialogTitle>
            <DialogDescription>
              Are you sure you want to permanently remove{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.title}
              </span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Yes, Delete Studio"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function MyListingsPage() {
  return (
    <PrivateRoute>
      <MyListingsContent />
    </PrivateRoute>
  );
}
