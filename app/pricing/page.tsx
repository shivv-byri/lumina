import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "For casual browsing and inspiration collecting.",
    features: ["Browse curated gallery", "Save up to 10 inspirations", "Weekly newsletter"],
    cta: "Current Plan",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$12",
    description: "For designers shipping modern web experiences.",
    features: [
      "Unlimited saves",
      "Priority submissions",
      "Team collections",
      "Early access drops",
    ],
    cta: "Get Pro",
    highlight: true,
  },
  {
    name: "Ultra",
    price: "$29",
    description: "For studios and agencies scaling discovery.",
    features: ["Multi-seat access", "Private boards", "Dedicated curation", "Analytics"],
    cta: "Go Ultra",
    highlight: false,
  },
];

const activePlan = "Free";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white px-6 pt-24 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-400">
            Pricing
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Choose the plan that fits your studio
          </h1>
          <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
            Flexible plans built for solo creators, teams, and agencies.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const isActive = plan.name === activePlan;
            return (
              <Card
                key={plan.name}
                aria-current={isActive ? "true" : undefined}
                className={`relative overflow-hidden border transition-all duration-300 focus-within:ring-2 focus-within:ring-indigo-500/60 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-2xl ${
                  plan.highlight
                    ? "border-indigo-400/70 bg-indigo-50/60 shadow-xl hover:shadow-indigo-500/20 dark:border-indigo-500/70 dark:bg-indigo-500/10"
                    : "border-zinc-200/70 bg-white/80 shadow-sm hover:shadow-zinc-200/40 dark:border-zinc-800 dark:bg-zinc-900/60"
                } ${
                  isActive
                    ? "ring-1 ring-indigo-500/50 dark:ring-indigo-400/40"
                    : ""
                }`}
              >
              <CardHeader className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {plan.highlight && (
                    <Badge className="w-fit bg-indigo-600 text-white">Most Popular</Badge>
                  )}
                  {isActive && (
                    <Badge variant="outline" className="w-fit border-indigo-300/70 text-indigo-600 dark:border-indigo-500/60 dark:text-indigo-300">
                      Active
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {plan.description}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <span className="text-4xl font-semibold">{plan.price}</span>
                  <span className="ml-2 text-sm text-zinc-500 dark:text-zinc-400">/month</span>
                </div>
                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.highlight ? "default" : "outline"}
                  asChild
                >
                  <Link href="/pricing">{plan.cta}</Link>
                </Button>
              </CardContent>
            </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}
