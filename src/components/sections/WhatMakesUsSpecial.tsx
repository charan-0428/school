"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Brain,
  Fingerprint,
  Zap,
  Heart,
  Layers,
  Cpu,
  MousePointer2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const specialFeatures = [
  {
    icon: Brain,
    title: "AI-First Approach",
    description:
      "We don't bolt on AI as an afterthought. We architect it into the core of your product — from intelligent automation to predictive features that genuinely transform user workflows.",
    gradient: "from-blue-500 via-cyan-500 to-blue-500",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Heart,
    title: "Obsessive UX Focus",
    description:
      "Every pixel, every interaction, every micro-animation serves a purpose. We craft experiences that feel intuitive, delightful, and keep users coming back.",
    gradient: "from-emerald-500 via-teal-500 to-emerald-500",
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
  },
];

const differentiators = [
  {
    icon: Cpu,
    label: "Smart Automation",
    description: "AI that works behind the scenes",
  },
  {
    icon: MousePointer2,
    label: "Intuitive Design",
    description: "Zero learning curve interfaces",
  },
  {
    icon: Sparkles,
    label: "Delightful Details",
    description: "Micro-interactions that matter",
  },
  {
    icon: Layers,
    label: "Seamless Integration",
    description: "AI blends into your workflow",
  },
  {
    icon: Zap,
    label: "Instant Intelligence",
    description: "Real-time AI-powered insights",
  },
  {
    icon: Fingerprint,
    label: "Personalized UX",
    description: "Adapts to each user uniquely",
  },
];

export default function WhatMakesUsSpecial() {
  return (
    <section id="special" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 mesh-bg pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/30 mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
              What Makes Us Special
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mb-6">
            <span className="text-slate-50">We Build </span>
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Intelligent
            </span>
            <br />
            <span className="text-slate-50">Products That </span>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
              Users Love
            </span>
          </h2>

          <p className="text-slate-400 text-lg lg:text-xl max-w-3xl mx-auto">
            Others write code. We create experiences powered by AI that feel
            magical. It&apos;s not just about features — it&apos;s about how they make
            people feel.
          </p>
        </motion.div>

        {/* Main feature cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {specialFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group relative"
              >
                {/* Gradient border effect */}
                <div
                  className={cn(
                    "absolute -inset-[1px] rounded-3xl bg-gradient-to-r opacity-50 blur-sm group-hover:opacity-100 transition-opacity duration-500",
                    feature.gradient
                  )}
                />

                {/* Card */}
                <div className="relative glass rounded-3xl p-8 lg:p-10 h-full border border-white/5">
                  {/* Icon */}
                  <div
                    className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                      feature.iconBg
                    )}
                  >
                    <Icon className={cn("w-8 h-8", feature.iconColor)} />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-50 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-base lg:text-lg leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative element */}
                  <div
                    className={cn(
                      "absolute top-8 right-8 w-24 h-24 rounded-full opacity-10 blur-2xl transition-all duration-500 group-hover:opacity-30 group-hover:scale-150",
                      i === 0 ? "bg-blue-500" : "bg-emerald-500"
                    )}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Differentiators grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 lg:p-10 border border-white/5"
        >
          <div className="text-center mb-8">
            <h3 className="text-xl lg:text-2xl font-bold text-slate-50 mb-2">
              Where AI Meets Exceptional UX
            </h3>
            <p className="text-slate-400">
              The intersection that creates products people can&apos;t stop using
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {differentiators.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group text-center p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 cursor-default"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-slate-300 group-hover:text-blue-400 transition-colors duration-300" />
                  </div>
                  <p className="text-sm font-semibold text-slate-200 mb-1">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-500">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-slate-400 text-sm">AI-Powered</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-slate-700" />
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-400 text-sm">Human-Centered</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-slate-700" />
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-violet-500 animate-pulse" />
              <span className="text-slate-400 text-sm">Results-Driven</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
