"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, ArrowRight, PhoneCall, ShieldCheck, Sparkles } from "lucide-react";

import { ModeToggle } from "../ModeToggle";
import LanguageSwitcher from "../LanguageSwitcher";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book Demo", href: "#demo" },
];

const FEATURES = [
  {
    title: "24/7 appointment setting",
    description:
      "Answer every call, capture new patient details, and book chair time directly into your scheduler.",
    icon: PhoneCall,
  },
  {
    title: "Instant customer support",
    description:
      "Handle post-op questions, billing FAQs, and insurance verifications with consistent, compliant responses.",
    icon: ShieldCheck,
  },
  {
    title: "Sales qualification",
    description:
      "Qualify high-value cosmetic and implant leads, then route hot prospects to your team in real time.",
    icon: Sparkles,
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "$349",
    cadence: "/month",
    description: "Perfect for single-location practices getting started with AI voice.",
    features: [
      "Up to 600 minutes",
      "1 voice agent",
      "Appointment booking integrations",
      "Call transcripts & summaries",
    ],
  },
  {
    name: "Growth",
    price: "$749",
    cadence: "/month",
    description: "Scale coverage across multiple departments and after-hours calls.",
    features: [
      "Up to 2,000 minutes",
      "3 voice agents",
      "Insurance & billing workflows",
      "Priority onboarding",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    description: "For multi-location DSOs with advanced compliance and analytics needs.",
    features: [
      "Unlimited minutes",
      "Custom integrations",
      "Dedicated success manager",
      "HIPAA & SOC 2 reports",
    ],
  },
];

export default function HomeIndex() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 w-full border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="#" className="flex items-center gap-2 font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Globe className="h-5 w-5" />
            </span>
            <span className="text-lg">Dental Voice AI</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ModeToggle />
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_55%)]" />
          <div className="container relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-20 pt-16 sm:px-6 lg:flex-row lg:items-center lg:pt-20">
            <div className="flex-1 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                New: AI agents built for dental front desks
              </span>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Modern AI voice agents that fill your schedule while you focus on care.
              </h1>
              <p className="text-lg text-muted-foreground">
                Automate appointment setting, customer support, and sales qualification with
                human-sounding AI trained for dental practices. Capture every call, respond in
                seconds, and never miss a revenue opportunity.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="gap-2">
                  Book a demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline">
                  See pricing
                </Button>
              </div>
              <div className="grid gap-4 text-sm text-muted-foreground sm:grid-cols-3">
                <div className="rounded-xl border border-border/60 bg-background/80 p-4">
                  <p className="text-xl font-semibold text-foreground">92%</p>
                  <p>Call answer rate after-hours</p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/80 p-4">
                  <p className="text-xl font-semibold text-foreground">4.8x</p>
                  <p>Faster lead qualification</p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/80 p-4">
                  <p className="text-xl font-semibold text-foreground">+32%</p>
                  <p>More booked appointments</p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="rounded-3xl border border-border/60 bg-gradient-to-br from-muted/30 to-muted/5 p-6 shadow-2xl">
                <div className="space-y-6 rounded-2xl bg-background/80 p-6">
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-muted-foreground">
                      Live call preview
                    </p>
                    <h2 className="text-2xl font-semibold">
                      “Hi Sarah, I can book you for Tuesday at 2 PM or Thursday at 10 AM.”
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      The AI agent confirms insurance, captures reason for visit, and sends a
                      confirmation text instantly.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-sm">
                    <p className="font-medium text-foreground">Next actions</p>
                    <ul className="mt-3 space-y-2 text-muted-foreground">
                      <li>• Appointment booked in Dentrix</li>
                      <li>• Intake form sent via SMS</li>
                      <li>• Follow-up call queued if no response</li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>HIPAA-ready call handling</span>
                    <span>Avg response time: 0.8s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-border/60 bg-muted/10">
          <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Built for dental teams
              </p>
              <h2 className="text-3xl font-semibold">Three core use cases, one platform</h2>
              <p className="text-muted-foreground">
                Replace missed calls with a trusted AI assistant that understands your workflows
                and keeps patients cared for.
              </p>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <Card key={feature.title} className="border-border/60 bg-background/80">
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="mt-4 text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="border-t border-border/60">
          <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                  Simple pricing
                </p>
                <h2 className="text-3xl font-semibold">Plans designed for every practice</h2>
                <p className="text-muted-foreground">
                  Start quickly and scale as your call volume grows. All plans include reporting,
                  CRM sync, and a dedicated onboarding specialist.
                </p>
              </div>
              <Button variant="outline">Download pricing sheet</Button>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PRICING.map((plan) => (
                <Card
                  key={plan.name}
                  className={`border-border/60 ${
                    plan.featured
                      ? "border-primary/60 bg-primary/10 shadow-xl"
                      : "bg-background/80"
                  }`}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{plan.name}</span>
                      {plan.featured ? (
                        <span className="rounded-full bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">
                          Most popular
                        </span>
                      ) : null}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-semibold">{plan.price}</span>
                      <span className="text-sm text-muted-foreground">{plan.cadence}</span>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {plan.features.map((feature) => (
                        <li key={feature}>• {feature}</li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={plan.featured ? "default" : "outline"}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="border-t border-border/60 bg-muted/10">
          <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                  Book a demo
                </p>
                <h2 className="text-3xl font-semibold">
                  See how AI voice agents lift your front desk workload
                </h2>
                <p className="text-muted-foreground">
                  Get a live walkthrough tailored to your practice. We will map your call flows,
                  identify quick wins, and show how to launch in as little as 2 weeks.
                </p>
                <div className="rounded-2xl border border-border/60 bg-background/80 p-6 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">What you will get</p>
                  <ul className="mt-3 space-y-2">
                    <li>• Call audit + missed opportunity report</li>
                    <li>• Custom voice agent script aligned to your brand</li>
                    <li>• Integration plan for your PMS and scheduling tools</li>
                  </ul>
                </div>
              </div>
              <Card className="border-border/60 bg-background/90">
                <CardHeader>
                  <CardTitle>Schedule your demo</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="name">
                        Full name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Jordan Lee"
                        className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="email">
                        Work email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="jordan@brightdental.com"
                        className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="size">
                        Practice size
                      </label>
                      <select
                        id="size"
                        name="size"
                        className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <option>1 location</option>
                        <option>2-5 locations</option>
                        <option>6-15 locations</option>
                        <option>16+ locations</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="notes">
                        What do you want to automate?
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={4}
                        placeholder="Appointment booking, recalls, insurance questions..."
                        className="w-full resize-none rounded-lg border border-border/60 bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </div>
                    <Button className="w-full" size="lg">
                      Book my demo
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      By submitting, you agree to receive communications from Dental Voice AI.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <p>© 2024 Dental Voice AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Security
            </Link>
            <Link href="#" className="hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
