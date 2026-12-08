"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Aperture, Globe, Share2, Video } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed to StudioSpace producer updates!");
    setEmail("");
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-xl"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Aperture className="h-4 w-4" />
              </div>
              <span>StudioSpace</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The premier marketplace for photographers, filmmakers, podcasters,
              and musicians to book inspiring hourly production spaces.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-md border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="rounded-md border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Video className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-md border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider">
              Explore Spaces
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/studios?category=Photo+Studios"
                  className="hover:text-primary"
                >
                  Photo Studios
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Sound+Stages"
                  className="hover:text-primary"
                >
                  Sound Stages
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Podcast+Rooms"
                  className="hover:text-primary"
                >
                  Podcast Rooms
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Music+Suites"
                  className="hover:text-primary"
                >
                  Music Suites
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Art+Workshops"
                  className="hover:text-primary"
                >
                  Art Workshops
                </Link>
              </li>
            </ul>
          </div>

          {/* Hosting & Account */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider">
              Creators & Hosts
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/studios" className="hover:text-primary">
                  Browse All Studios
                </Link>
              </li>
              <li>
                <Link href="/add-studio" className="hover:text-primary">
                  List Your Studio
                </Link>
              </li>
              <li>
                <Link href="/my-listings" className="hover:text-primary">
                  Host Dashboard
                </Link>
              </li>
              <li>
                <Link href="/my-bookings" className="hover:text-primary">
                  My Bookings
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider">
              Producer Digest
            </h4>
            <p className="text-sm text-muted-foreground">
              Get notified when new daylight lofts and sound stages launch in
              your city.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="producer@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit">Join</Button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 StudioSpace Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/studios" className="hover:text-primary">
              Host Protection
            </Link>
            <Link href="/studios" className="hover:text-primary">
              Cancellation Policy
            </Link>
            <Link href="/studios" className="hover:text-primary">
              Terms & Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
