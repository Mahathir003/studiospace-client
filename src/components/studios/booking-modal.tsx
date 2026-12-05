"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Calendar, Clock, Loader2 } from "lucide-react";
import { Studio } from "@/types";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface BookingModalProps {
  studio: Studio;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingModal({
  studio,
  open,
  onOpenChange,
}: BookingModalProps) {
  const router = useRouter();
  const { data: session } = useSession();

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("13:00");
  const [submitting, setSubmitting] = useState(false);

  const calculateHours = () => {
    if (!startTime || !endTime) return 0;
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    const diff = eh + em / 60 - (sh + sm / 60);
    return diff > 0 ? Number(diff.toFixed(2)) : 0;
  };

  const totalHours = calculateHours();
  const totalCost = Number((totalHours * studio.hourlyRate).toFixed(2));

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please log in to book a studio.");
      router.push(`/login?redirect=/studios/${studio._id}`);
      return;
    }

    if (totalHours <= 0) {
      toast.error("End time must be after start time.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          studioId: studio._id,
          studioTitle: studio.title,
          studioImage: studio.imageUrl,
          studioLocation: studio.location,
          hourlyRate: studio.hourlyRate,
          userName: session.user.name || "Creator",
          userEmail: session.user.email,
          date,
          startTime,
          endTime,
          totalHours,
          totalCost,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to reserve studio slot.");
        setSubmitting(false);
        return;
      }

      toast.success("Booking submitted! Status: Pending confirmation.");
      onOpenChange(false);
      router.push("/my-bookings");
    } catch {
      toast.error("Network error while booking studio.");
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reserve {studio.title}</DialogTitle>
          <DialogDescription>
            Select your shoot date and hourly window. Your slot will be checked
            against confirmed bookings.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleConfirmBooking} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="booking-date">Shoot Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="booking-date"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                className="pl-9"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-time">Start Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="start-time"
                  type="time"
                  className="pl-9"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="end-time">End Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="end-time"
                  type="time"
                  className="pl-9"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-muted/40 p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Hourly Rate</span>
              <span className="font-medium">${studio.hourlyRate}/hr</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium">{totalHours} hrs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Refundable Security Deposit
              </span>
              <span className="font-medium">${studio.securityDeposit}</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-base font-bold">
              <span>Estimated Shoot Total</span>
              <span className="text-primary">${totalCost}</span>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || totalHours <= 0}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Reserving...
                </>
              ) : (
                "Confirm Reservation"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
