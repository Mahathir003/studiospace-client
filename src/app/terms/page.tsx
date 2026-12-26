import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Terms & Privacy",
  description: "Terms of use and privacy summary for StudioSpace.",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </Button>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <Shield className="h-4 w-4" />
          <span>Policies</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">
          Terms &amp; Privacy Notice
        </h1>
        <p className="text-sm text-muted-foreground">
          StudioSpace is a full-stack portfolio demonstration of a peer-to-peer
          creative studio booking marketplace.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-6 p-6 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">
              1. Bookings &amp; Payments
            </h2>
            <p>
              All studio rates, deposits, and booking totals shown on this
              platform are for demonstration purposes only. No real payment
              processing takes place.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">
              2. Account Data &amp; Security
            </h2>
            <p>
              Authentication uses Better-Auth sessions and HTTP-only JWT
              cookies proxied through the client origin. Host email addresses
              are hidden from public studio listings and shown only to the
              listing owner and authorized bookings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-foreground">
              3. Cancellations &amp; Conflict Checking
            </h2>
            <p>
              Guests may cancel their own pending requests from My Bookings.
              Hosts can confirm, complete, or decline incoming requests from the
              Host Dashboard. Confirmed time slots are checked server-side to
              prevent double bookings.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
