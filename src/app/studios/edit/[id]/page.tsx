"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Loader2, Save, Upload, ShieldAlert } from "lucide-react";
import { Studio } from "@/types";
import { uploadImageToImgbb } from "@/lib/imgbb";
import { STUDIO_CATEGORIES, AMENITY_OPTIONS } from "@/lib/constants";
import { PrivateRoute } from "@/components/auth/private-route";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function EditStudioForm() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>("Photo Studios");
  const [hourlyRate, setHourlyRate] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [maxCapacity, setMaxCapacity] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [amenities, setAmenities] = useState<string[]>([]);
  const [overview, setOverview] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");

  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchStudio() {
      try {
        const res = await fetch(`/api/studios/${params.id}`, {
          credentials: "include",
        });
        if (res.ok) {
          const data: Studio = await res.json();
          if (data.isOwner === false) {
            setForbidden(true);
            return;
          }
          setTitle(data.title);
          setCategory(data.category);
          setHourlyRate(String(data.hourlyRate));
          setSecurityDeposit(String(data.securityDeposit));
          setMaxCapacity(String(data.maxCapacity));
          setLocation(data.location);
          setImageUrl(data.imageUrl);
          setAmenities(data.amenities || []);
          setOverview(data.overview);
          setOwnerName(data.ownerName);
          setOwnerEmail(data.ownerEmail || "");
        } else {
          toast.error("Studio not found.");
          router.push("/my-listings");
        }
      } catch {
        toast.error("Failed to load studio details.");
      } finally {
        setLoading(false);
      }
    }

    if (params.id) {
      fetchStudio();
    }
  }, [params.id, router]);

  const toggleAmenity = (item: string) => {
    setAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item],
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const uploadedUrl = await uploadImageToImgbb(file);
      setImageUrl(uploadedUrl);
      toast.success("New cover image uploaded!");
    } catch (error: unknown) {
      toast.error((error as Error).message || "Image upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`/api/studios/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          title,
          category,
          hourlyRate: Number(hourlyRate),
          securityDeposit: Number(securityDeposit),
          maxCapacity: Number(maxCapacity),
          location,
          imageUrl,
          amenities,
          overview,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to update studio.");
        setSubmitting(false);
        return;
      }

      toast.success("Studio updated successfully!");
      router.push("/my-listings");
    } catch {
      toast.error("Network error while updating studio.");
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-12 space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-[500px] w-full rounded-xl" />
      </div>
    );
  }

  if (forbidden) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <ShieldAlert className="h-12 w-12 text-destructive" />
        <h2 className="mt-4 text-2xl font-bold">Access Denied</h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          You can only edit studio listings that you own.
        </p>
        <Button asChild className="mt-6">
          <Link href="/my-listings">Back to My Listings</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/my-listings">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to My Listings
        </Link>
      </Button>

      <Card className="border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            Update Studio Listing
          </CardTitle>
          <CardDescription>
            Modify rates, equipment checklist, or workspace details.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-title">Studio Title</Label>
                <Input
                  id="edit-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  minLength={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STUDIO_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="edit-rate">Hourly Rate ($)</Label>
                <Input
                  id="edit-rate"
                  type="number"
                  min="1"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-deposit">Security Deposit ($)</Label>
                <Input
                  id="edit-deposit"
                  type="number"
                  min="0"
                  value={securityDeposit}
                  onChange={(e) => setSecurityDeposit(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-capacity">Max Capacity</Label>
                <Input
                  id="edit-capacity"
                  type="number"
                  min="1"
                  step="1"
                  value={maxCapacity}
                  onChange={(e) => setMaxCapacity(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-location">Location / Address</Label>
              <Input
                id="edit-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <div className="space-y-3">
              <Label>Cover Image</Label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-primary/50 bg-primary/5 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  {uploadingImage ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Replace Image
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileUpload}
                    disabled={uploadingImage}
                  />
                </label>

                <Input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  required
                  className="flex-1"
                />
              </div>

              {imageUrl && (
                <div className="relative aspect-[16/7] w-full overflow-hidden rounded-lg border bg-muted">
                  <img
                    src={imageUrl}
                    alt="Studio preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Label>Amenities &amp; Gear</Label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {AMENITY_OPTIONS.map((item) => {
                  const checked = amenities.includes(item);
                  return (
                    <label
                      key={item}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-sm transition-colors ${
                        checked
                          ? "border-primary bg-primary/5 font-medium"
                          : "border-border hover:bg-muted/40"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAmenity(item)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-overview">Detailed Overview</Label>
              <Textarea
                id="edit-overview"
                rows={4}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                minLength={10}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-lg border bg-muted/30 p-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Host Name (Read-only)
                </Label>
                <Input value={ownerName} readOnly disabled />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Host Email (Read-only)
                </Label>
                <Input value={ownerEmail} readOnly disabled />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full font-semibold"
              disabled={submitting || uploadingImage}
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Studio Changes
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function EditStudioPage() {
  return (
    <PrivateRoute>
      <Suspense
        fallback={
          <div className="container mx-auto max-w-3xl px-4 py-12 space-y-6">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-[500px] w-full rounded-xl" />
          </div>
        }
      >
        <EditStudioForm />
      </Suspense>
    </PrivateRoute>
  );
}
