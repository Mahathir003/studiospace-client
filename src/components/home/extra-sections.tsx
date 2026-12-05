import {
  Search,
  Clock,
  CheckCircle2,
  Clapperboard,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Headphones,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const bookingSteps = [
  {
    step: "01",
    title: "Discover Spaces",
    description:
      "Browse vetted photography lofts, sound stages, and recording suites filtered by gear and location.",
    icon: Search,
  },
  {
    step: "02",
    title: "Select Shoot Hours",
    description:
      "Pick your production date and exact hourly window with transparent upfront rates and zero hidden fees.",
    icon: Clock,
  },
  {
    step: "03",
    title: "Book Instantly",
    description:
      "Submit your reservation slot with real-time conflict protection and track confirmation status live.",
    icon: CheckCircle2,
  },
  {
    step: "04",
    title: "Create & Produce",
    description:
      "Arrive on set, plug into house lighting or audio rigs, and bring your creative vision to life.",
    icon: Clapperboard,
  },
];

const guarantees = [
  {
    title: "Liability Protection",
    description:
      "Every confirmed studio booking includes baseline property and production liability coverage.",
    icon: ShieldCheck,
  },
  {
    title: "Verified Host Profiles",
    description:
      "All studio owners and spaces undergo identity and equipment spec verification before listing.",
    icon: BadgeCheck,
  },
  {
    title: "Equipment Safety",
    description:
      "Clear security deposit terms and documented gear checklists protect both hosts and production crews.",
    icon: Wrench,
  },
  {
    title: "24/7 Host & Crew Support",
    description:
      "Dedicated production specialists on standby for last-minute call-sheet changes or access help.",
    icon: Headphones,
  },
];

export function ExtraHomeSections() {
  return (
    <>
      {/* Section 1: How Booking Works */}
      <section id="how-it-works" className="border-y bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Seamless Production Workflow
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight">
              How Booking Works
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              From scouting the right acoustics to rolling camera in four simple
              steps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  className="relative h-full border-border/60"
                >
                  <CardContent className="flex h-full flex-col justify-between p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-2xl font-black text-muted-foreground/30">
                        {item.step}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Host Guarantee & Creator Support */}
      <section id="about-us" className="container mx-auto px-4 py-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Built for Working Productions
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">
            Host Guarantee &amp; Creator Support
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Whether you own a commercial cyclorama loft or are booking your
            first podcast session, StudioSpace keeps every shoot protected.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="h-full border-border/60 bg-card"
              >
                <CardContent className="flex h-full flex-col space-y-3 p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
