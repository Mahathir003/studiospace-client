"use client";

import { useEffect, useState } from "react";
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
} from "lucide-react";
import { Studio } from "@/types";
import { useSession } from "@/lib/auth-client";
import { PrivateRoute } from "@/components/auth/private-route";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function MyListingsContent() {
  const { data: session } = useSession();
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Studio | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function fetchMyListings() {
      if (!session?.user?.email) return;
      try {
        const res = await fetch(
          `${API_URL}/api/studios?ownerEmail=${encodeURIComponent(session.user.email)}`,
        );
        if (res.ok) {
          const data = await res.json();
          setStudios(data);
        }
      } catch (error) {
        console.error("Failed to fetch user listings:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMyListings();
  }, [session?.user?.email]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      const res = await fetch(`${API_URL}/api/studios/${deleteTarget._id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        const data = await res.json();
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

  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Host Dashboard
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            My Studio Listings
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage pricing, specs, and availability for your listed spaces.
          </p>
        </div>

        <Button asChild>
          <Link href="/add-studio">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Studio
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton key={idx} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : studios.length === 0 ? (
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
