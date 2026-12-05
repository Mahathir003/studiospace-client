"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Upload, Loader2, PlusCircle } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { uploadImageToImgbb } from "@/lib/imgbb";
import { PrivateRoute } from "@/components/auth/private-route";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORIES = [
  "Photo Studios",
  "Sound Stages",
  "Podcast Rooms",
  "Music Suites",
  "Art Workshops",
];

const AMENITY_OPTIONS = [
  "Cyclorama Wall",
  "Soundproof Acoustic Panels",
  "3-Point LED Lighting Kit",
  "High-Speed Fiber Wi-Fi",
  "Green Screen Backdrop",
  "Shure SM7B Podcast Mics",
  "Makeup & Wardrobe Dressing Room",
  "Freight Elevator & Load-In Access",
  "Climate Control / AC",
  "Client Lounge & Espresso Bar",
];

function AddStudioForm() {
  const router = useRouter();
  const { data: session } = useSession();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photo Studios");
  const [hourlyRate, setHourlyRate] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [maxCapacity, setMaxCapacity] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [amenities, setAmenities] = useState<string[]>([
    "High-Speed Fiber Wi-Fi",
    "Climate Control / AC",
  ]);
  const [overview, setOverview] = useState("");

  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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
      toast.success("Studio cover image uploaded!");
    } catch (error: unknown) {
      toast.error(
        (error as Error).message || "Failed to upload image to imgbb",
      );
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) {
      toast.error("Please upload a cover image or enter a valid image URL.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/studios`, {
        method: "POST",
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
          ownerName: session?.user?.name || "Studio Host",
          ownerEmail: session?.user?.email,
          ownerPhoto: session?.user?.image || "",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to publish studio listing.");
        setSubmitting(false);
        return;
      }

      toast.success("Studio listed successfully!");
      router.push("/my-listings");
    } catch {
      toast.error("Network error while creating studio.");
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Card className="border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl font-bold">
            <PlusCircle className="h-6 w-6 text-primary" />
            List a New Production Studio
          </CardTitle>
          <CardDescription>
            Share your creative space with filmmakers, photographers,
            podcasters, and musicians.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title & Category */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title">Studio Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Daylight Cyclorama Loft & Stage"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Pricing & Capacity */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                <Input
                  id="hourlyRate"
                  type="number"
                  min="1"
                  placeholder="75"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="securityDeposit">Security Deposit ($)</Label>
                <Input
                  id="securityDeposit"
                  type="number"
                  min="0"
                  placeholder="150"
                  value={securityDeposit}
                  onChange={(e) => setSecurityDeposit(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxCapacity">Max Capacity (Crew)</Label>
                <Input
                  id="maxCapacity"
                  type="number"
                  min="1"
                  placeholder="12"
                  value={maxCapacity}
                  onChange={(e) => setMaxCapacity(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location / Full Address</Label>
              <Input
                id="location"
                placeholder="e.g., 420 Mercer St, Suite 4B, SoHo, NY"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            {/* Image Upload (imgbb) + URL */}
            <div className="space-y-3">
              <Label>Studio Cover Image (Upload via imgbb or paste URL)</Label>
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
                      Upload Image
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
                  placeholder="https://i.ibb.co/..."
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

            {/* Amenities Checkboxes */}
            <div className="space-y-3">
              <Label>Amenities &amp; Included Gear</Label>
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

            {/* Detailed Overview */}
            <div className="space-y-2">
              <Label htmlFor="overview">
                Detailed Overview &amp; House Rules
              </Label>
              <Textarea
                id="overview"
                rows={4}
                placeholder="Describe ceiling height, natural light windows, power amps, acoustic treatment, and load-in instructions..."
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                required
              />
            </div>

            {/* Read-only Host Info */}
            <div className="grid grid-cols-1 gap-4 rounded-lg border bg-muted/30 p-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Host Name (Read-only)
                </Label>
                <Input value={session?.user?.name || ""} readOnly disabled />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Host Email (Read-only)
                </Label>
                <Input value={session?.user?.email || ""} readOnly disabled />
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
                  Publishing Studio...
                </>
              ) : (
                "Publish Studio Listing"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AddStudioPage() {
  return (
    <PrivateRoute>
      <AddStudioForm />
    </PrivateRoute>
  );
}
