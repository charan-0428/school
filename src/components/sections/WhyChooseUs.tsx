"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Zap,
  Clock,
  Shield,
  Users,
  TrendingUp,
  Headphones,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

const reasons = [
  {
    icon: Brain,
    title: "Real AI Integration",
    description:
      "We don't just talk AI — we build it into your products. From intelligent automation to ML-powered features, we deliver AI solutions that create tangible business value.",
    color: "blue",
    featured: true,
  },
  {
    icon: Zap,
    title: "Advanced Technical Expertise",
    description:
      "Our team stays ahead of the curve with cutting-edge technologies, architectural patterns, and industry best practices that give your product a competitive edge.",
    color: "emerald",
    featured: true,
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Global team coverage means we're always available. Critical issues don't wait for business hours, and neither do we.",
    color: "violet",
    featured: true,
  },
  {
    icon: Shield,
    title: "Security-First Approach",
    description:
      "Enterprise-grade security baked into every layer. SOC 2 compliant practices, regular audits, and proactive vulnerability management.",
    color: "blue",
    featured: false,
  },
  {
    icon: TrendingUp,
    title: "Scalable Architecture",
    description:
      "Build for today, scale for tomorrow. Our solutions are designed to handle 10x growth without costly rewrites.",
    color: "emerald",
    featured: false,
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Direct access to senior engineers who know your codebase. No ticket queues, no junior handoffs — just expert help when you need it.",
    color: "violet",
    featured: false,
  },
  {
    icon: Rocket,
    title: "Rapid Delivery",
    description:
      "Agile sprints, continuous deployment, and a bias for action. We ship production-ready code faster without cutting corners.",
    color: "blue",
    featured: false,
  },
  {
    icon: Users,
    title: "Transparent Partnership",
    description:
      "Real-time project visibility, honest estimates, and proactive communication. We succeed when you succeed.",
    color: "emerald",
    featured: false,
  },
];

const colorMap = {
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    borderHover: "hover:border-blue-500/60",
    icon: "text-blue-400",
    glow: "hover:shadow-blue-500/20",
    gradient: "from-blue-500/20 to-transparent",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    borderHover: "hover:border-emerald-500/60",
    icon: "text-emerald-400",
    glow: "hover:shadow-emerald-500/20",
    gradient: "from-emerald-500/20 to-transparent",
  },
  violet: {
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    borderHover: "hover:border-violet-500/60",
    icon: "text-violet-400",
    glow: "hover:shadow-violet-500/20",
    gradient: "from-violet-500/20 to-transparent",
  },
};

export default function WhyChooseUs() {
  const featuredReasons = reasons.filter((r) => r.featured);
  const otherReasons = reasons.filter((r) => !r.featured);

  return (
    <section id="why-us" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/5 via-transparent to-violet-950/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight mb-4">
            The Advantage You&apos;ve Been Looking For
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We combine technical excellence with genuine partnership to deliver
            results that matter. Here&apos;s what sets us apart.
          </p>
        </motion.div>

        {/* Featured cards - larger, more prominent */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {featuredReasons.map((reason, i) => {
            const Icon = reason.icon;
            const colors = colorMap[reason.color as keyof typeof colorMap];

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={cn(
                  "group glass rounded-2xl p-8 border relative overflow-hidden",
                  "hover:shadow-2xl transition-all duration-500 cursor-default",
                  colors.border,
                  colors.borderHover,
                  colors.glow
                )}
              >
                {/* Gradient overlay on hover */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                    colors.gradient
                  )}
                />

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110",
                      colors.bg
                    )}
                  >
                    <Icon className={cn("w-7 h-7", colors.icon)} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-50 mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Secondary cards - grid of smaller cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherReasons.map((reason, i) => {
            const Icon = reason.icon;
            const colors = colorMap[reason.color as keyof typeof colorMap];

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                whileHover={{ y: -4 }}
                className={cn(
                  "group glass rounded-xl p-5 border",
                  "hover:shadow-xl transition-all duration-300 cursor-default",
                  colors.border,
                  colors.borderHover,
                  colors.glow
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110",
                    colors.bg
                  )}
                >
                  <Icon className={cn("w-5 h-5", colors.icon)} />
                </div>

                {/* Content */}
                <h3 className="text-base font-bold text-slate-50 mb-2">
                  {reason.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="glass inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-blue-500/20">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-8 h-8 rounded-full border-2 border-[#0f172a] flex items-center justify-center text-xs font-bold",
                    i === 0 && "bg-blue-500 text-white",
                    i === 1 && "bg-emerald-500 text-white",
                    i === 2 && "bg-violet-500 text-white",
                    i === 3 && "bg-slate-600 text-slate-200"
                  )}
                >
                  {i === 3 ? "+" : ["J", "S", "A"][i]}
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-slate-50 text-sm font-semibold">
                Join 50+ companies who made the switch
              </p>
              <p className="text-slate-400 text-xs">
                See why teams trust us with their critical projects
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
