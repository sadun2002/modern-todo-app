"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  Users,
  Calendar,
  FolderKanban,
  Star,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: FolderKanban,
    title: "Project Management",
    description: "Organize tasks into projects with Kanban boards, list views, and timelines.",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    icon: Calendar,
    title: "Smart Calendar",
    description: "Visualize your schedule with month, week, and day views with drag & drop.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Track productivity with completion rates, streaks, and focus time analytics.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Invite team members, assign tasks, comment, and collaborate in real-time.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Sparkles,
    title: "AI-Powered",
    description: "Let AI break down tasks, suggest priorities, and plan your day automatically.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Row-level security, JWT auth, audit logs, and role-based access control.",
    gradient: "from-slate-500 to-gray-500",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for personal use",
    features: ["Up to 100 tasks", "3 projects", "Basic analytics", "1 workspace"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "For power users",
    features: ["Unlimited tasks", "Unlimited projects", "Advanced analytics", "5 workspaces", "AI features", "File attachments", "Calendar sync"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Business",
    price: "$29",
    period: "/month",
    description: "For teams",
    features: ["Everything in Pro", "Unlimited workspaces", "Team collaboration", "Admin dashboard", "Priority support", "Custom integrations", "API access"],
    cta: "Contact Sales",
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))] overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[hsl(var(--background))]/80 backdrop-blur-xl border-b border-[hsl(var(--border))]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-lg text-gradient">TaskFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors">
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-medium shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6"
          >
            <Sparkles size={14} className="text-indigo-400" />
            <span className="text-sm font-medium text-indigo-400">Now with AI-powered planning</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="text-[hsl(var(--foreground))]">Manage tasks</span>
            <br />
            <span className="text-gradient">like never before</span>
          </h1>

          <p className="text-lg md:text-xl text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto mb-8">
            A powerful, beautiful task management app with projects, calendar, analytics, 
            AI features, and real-time collaboration — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl",
                "gradient-primary text-white font-semibold text-lg",
                "shadow-2xl shadow-indigo-500/30",
                "hover:opacity-90 transition-opacity"
              )}
            >
              Start for Free
              <ArrowRight size={20} />
            </Link>
            <a
              href="#features"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl",
                "border border-[hsl(var(--border))] bg-[hsl(var(--card))]",
                "text-[hsl(var(--foreground))] font-semibold text-lg",
                "hover:bg-[hsl(var(--accent))] transition-colors"
              )}
            >
              See Features
            </a>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center gap-12 mt-16"
          >
            {[
              { value: "50K+", label: "Active Users" },
              { value: "2M+", label: "Tasks Created" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-gradient">{stat.value}</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-5xl mx-auto mt-20 relative"
        >
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl shadow-black/20 overflow-hidden p-1">
            <div className="rounded-xl bg-[hsl(var(--background))] p-6 min-h-[400px]">
              {/* Mock Dashboard */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Completed", value: "24", color: "from-emerald-500 to-emerald-600" },
                  { label: "In Progress", value: "8", color: "from-indigo-500 to-indigo-600" },
                  { label: "Streak", value: "7d", color: "from-orange-500 to-orange-600" },
                  { label: "Score", value: "92%", color: "from-violet-500 to-violet-600" },
                ].map((card) => (
                  <div key={card.label} className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">{card.label}</p>
                    <p className="text-2xl font-bold text-[hsl(var(--foreground))] mt-1">{card.value}</p>
                    <div className={cn("h-1 rounded-full mt-2 bg-gradient-to-r", card.color)} style={{ width: "60%" }} />
                  </div>
                ))}
              </div>
              {/* Mock Tasks */}
              {["Design new landing page", "Review PR #342", "Write API docs"].map((task, i) => (
                <div key={task} className="flex items-center gap-3 p-3 rounded-xl border border-[hsl(var(--border))] mb-2 bg-[hsl(var(--card))]">
                  <div className={cn("w-5 h-5 rounded-full border-2", i === 0 ? "border-orange-500" : i === 1 ? "border-red-500" : "border-yellow-500")} />
                  <span className="text-sm font-medium text-[hsl(var(--foreground))]">{task}</span>
                  <div className="ml-auto flex gap-2">
                    <span className={cn("text-xs px-2 py-0.5 rounded-full", i === 0 ? "bg-orange-500/10 text-orange-500" : i === 1 ? "bg-red-500/10 text-red-500" : "bg-yellow-500/10 text-yellow-500")}>
                      {i === 0 ? "High" : i === 1 ? "Urgent" : "Medium"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-pink-500/20 rounded-3xl blur-3xl -z-10" />
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[hsl(var(--foreground))] mb-4">
              Everything you need to{" "}
              <span className="text-gradient">stay productive</span>
            </h2>
            <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
              Powerful features designed to help you manage tasks, projects, and teams with ease.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className={cn(
                  "group relative p-6 rounded-2xl border border-[hsl(var(--border))]",
                  "bg-[hsl(var(--card))] hover:shadow-2xl hover:shadow-black/10",
                  "transition-shadow cursor-pointer overflow-hidden"
                )}
              >
                <div className={cn("absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity", feature.gradient)} style={{ borderRadius: "0 0 0 100%" }} />
                <div className={cn("w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4", feature.gradient)}>
                  <feature.icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 relative">
        <div className="absolute inset-0 gradient-mesh pointer-events-none opacity-50" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[hsl(var(--foreground))] mb-4">
              Simple, transparent{" "}
              <span className="text-gradient">pricing</span>
            </h2>
            <p className="text-lg text-[hsl(var(--muted-foreground))]">
              Start free, upgrade when you need more power.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className={cn(
                  "relative p-6 rounded-2xl border",
                  plan.popular
                    ? "border-indigo-500/50 bg-gradient-to-b from-indigo-500/5 to-transparent shadow-xl shadow-indigo-500/10"
                    : "border-[hsl(var(--border))] bg-[hsl(var(--card))]"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full gradient-primary text-white text-xs font-medium">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">{plan.name}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">{plan.description}</p>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-[hsl(var(--foreground))]">{plan.price}</span>
                  <span className="text-[hsl(var(--muted-foreground))]">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-[hsl(var(--foreground))]">
                      <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={cn(
                    "w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all",
                    plan.popular
                      ? "gradient-primary text-white shadow-lg shadow-indigo-500/25 hover:opacity-90"
                      : "border border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))]"
                  )}
                >
                  {plan.cta}
                  <ChevronRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center p-12 rounded-3xl gradient-primary relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
            Ready to supercharge your productivity?
          </h2>
          <p className="text-lg text-white/80 mb-8 relative z-10">
            Join thousands of professionals using TaskFlow to get more done.
          </p>
          <Link
            href="/register"
            className="relative z-10 inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-indigo-600 font-semibold text-lg shadow-2xl hover:bg-white/90 transition-colors"
          >
            Get Started Free
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[hsl(var(--border))] py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-gradient">TaskFlow</span>
          </div>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            © 2026 TaskFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
