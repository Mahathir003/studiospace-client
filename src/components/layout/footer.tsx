"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Aperture, Instagram, Youtube, Linkedin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Subscribed to StudioSpace creator updates!");
    setEmail("");
  };

  return (
    <footer className="mt-auto border-t bg-muted/40">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Aperture className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Studio<span className="text-primary">Space</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Empowering filmmakers, photographers, podcasters, and musicians to
              discover and book vetted production spaces on demand.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {/* New X Logo */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-full border bg-background text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border bg-background text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border bg-background text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border bg-background text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/studios"
                  className="hover:text-primary transition-colors"
                >
                  Explore Studios
                </Link>
              </li>
              <li>
                <Link
                  href="/add-studio"
                  className="hover:text-primary transition-colors"
                >
                  Host Your Space
                </Link>
              </li>
              <li>
                <Link
                  href="/my-bookings"
                  className="hover:text-primary transition-colors"
                >
                  My Bookings
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Studio Categories
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/studios?category=Photo+Studios"
                  className="hover:text-primary transition-colors"
                >
                  Photo Studios
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Sound+Stages"
                  className="hover:text-primary transition-colors"
                >
                  Sound Stages
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Podcast+Rooms"
                  className="hover:text-primary transition-colors"
                >
                  Podcast Rooms
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Music+Suites"
                  className="hover:text-primary transition-colors"
                >
                  Music Suites
                </Link>
              </li>
              <li>
                <Link
                  href="/studios?category=Art+Workshops"
                  className="hover:text-primary transition-colors"
                >
                  Art Workshops
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Creator Newsletter
            </h3>
            <p className="text-sm text-muted-foreground">
              Get notified when new production stages and cyc walls launch in
              your city.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="you@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit">Join</Button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} StudioSpace Inc. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/#about-us" className="hover:text-primary">
              Terms of Service
            </Link>
            <Link href="/#about-us" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/#about-us" className="hover:text-primary">
              Host Protection
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
