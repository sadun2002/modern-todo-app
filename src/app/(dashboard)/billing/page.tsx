"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check, CreditCard, Sparkles, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Free", price: "$0", period: "forever", icon: Zap, current: true,
    features: ["Up to 100 tasks", "3 projects", "Basic analytics", "1 workspace"],
  },
  {
    name: "Pro", price: "$9", period: "/mo", icon: Sparkles, current: false,
    features: ["Unlimited tasks", "Unlimited projects", "Advanced analytics", "5 workspaces", "AI features", "File attachments", "Priority support"],
  },
  {
    name: "Business", price: "$29", period: "/mo", icon: Crown, current: false,
    features: ["Everything in Pro", "Unlimited workspaces", "Team collaboration", "Admin dashboard", "API access", "SSO", "Custom branding"],
  },
];

export default function BillingPage() {
  return (
    <div className="min-h-screen">
      <Header title="Billing" description="Manage your subscription" />
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Current Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">Current Plan</h3>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">You are currently on the <span className="font-semibold text-[hsl(var(--primary))]">Free</span> plan</p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[hsl(var(--accent))] text-sm font-medium text-[hsl(var(--foreground))]">
              Free
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="p-3 rounded-xl bg-[hsl(var(--accent))]">
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Tasks Used</p>
              <p className="text-lg font-bold text-[hsl(var(--foreground))]">47 / 100</p>
            </div>
            <div className="p-3 rounded-xl bg-[hsl(var(--accent))]">
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Projects</p>
              <p className="text-lg font-bold text-[hsl(var(--foreground))]">2 / 3</p>
            </div>
            <div className="p-3 rounded-xl bg-[hsl(var(--accent))]">
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Storage</p>
              <p className="text-lg font-bold text-[hsl(var(--foreground))]">12 MB</p>
            </div>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative p-6 rounded-2xl border",
                plan.name === "Pro"
                  ? "border-[hsl(var(--primary))]/50 bg-gradient-to-b from-[hsl(var(--primary))]/5 to-transparent"
                  : "border-[hsl(var(--border))] bg-[hsl(var(--card))]"
              )}
            >
              {plan.name === "Pro" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full gradient-primary text-white text-xs font-medium">
                  Recommended
                </div>
              )}
              <plan.icon size={24} className="text-[hsl(var(--primary))] mb-3" />
              <h3 className="text-lg font-bold text-[hsl(var(--foreground))]">{plan.name}</h3>
              <div className="mt-2 mb-4">
                <span className="text-3xl font-bold text-[hsl(var(--foreground))]">{plan.price}</span>
                <span className="text-[hsl(var(--muted-foreground))]">{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[hsl(var(--foreground))]">
                    <Check size={14} className="text-emerald-500" /> {f}
                  </li>
                ))}
              </ul>
              <button className={cn(
                "w-full py-2.5 rounded-xl text-sm font-medium transition-all",
                plan.current
                  ? "bg-[hsl(var(--accent))] text-[hsl(var(--muted-foreground))] cursor-default"
                  : plan.name === "Pro"
                    ? "gradient-primary text-white shadow-lg shadow-indigo-500/25 hover:opacity-90"
                    : "border border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))]"
              )}>
                {plan.current ? "Current Plan" : "Upgrade"}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
