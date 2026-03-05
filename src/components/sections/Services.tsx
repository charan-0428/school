"use client";

import { motion } from "framer-motion";
import { Cloud, Monitor, Smartphone, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    accent: "blue",
    accentClass: "text-blue-400",
    borderClass: "border-t-blue-500",
    glowClass: "group-hover:shadow-blue-500/10",
    description:
      "Infrastructure as Code, CI/CD pipeline automation, and Cloud Native architecture. We build the operational foundation that lets your engineering teams ship faster and sleep better.",
    tags: ["Terraform", "Docker", "Kubernetes", "GCP", "GitHub Actions", "Helm"],
  },
  {
    icon: Monitor,
    title: "Web Development",
    accent: "emerald",
    accentClass: "text-emerald-400",
    borderClass: "border-t-emerald-500",
    glowClass: "group-hover:shadow-emerald-500/10",
    description:
      "High-performance, SEO-friendly web applications built with modern frameworks and a relentless focus on Core Web Vitals. From marketing sites to complex SaaS products.",
    tags: ["React", "Next.js", "Angular", "TypeScript", "Node.js", "GraphQL"],
  },
  {
    icon: Smartphone,
    title: "App Development",
    accent: "violet",
    accentClass: "text-violet-400",
    borderClass: "border-t-violet-500",
    glowClass: "group-hover:shadow-violet-500/10",
    description:
      "Native and cross-platform mobile experiences that deliver on performance, usability, and platform guidelines. Built for both iOS and Android from a single codebase.",
    tags: ["React Native", "Flutter", "iOS", "Android", "Expo", "App Store"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight mb-4">
            Three teams. One partner.
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Each of our core practices is staffed by specialists — so you get expert
            execution at every layer of your stack.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={cn(
                  "group glass rounded-2xl p-8 border-t-2 flex flex-col",
                  "hover:shadow-2xl transition-all duration-300 cursor-default",
                  service.borderClass,
                  service.glowClass
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110",
                    service.accent === "blue"
                      ? "bg-blue-500/10"
                      : service.accent === "emerald"
                      ? "bg-emerald-500/10"
                      : "bg-violet-500/10"
                  )}
                >
                  <Icon className={cn("w-6 h-6", service.accentClass)} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-50 mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm mb-6 flex-1">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        "px-2.5 py-1 rounded-md text-xs font-medium border",
                        service.accent === "blue"
                          ? "bg-blue-500/10 text-blue-300 border-blue-500/20"
                          : service.accent === "emerald"
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                          : "bg-violet-500/10 text-violet-300 border-violet-500/20"
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Learn more */}
                <button
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className={cn(
                    "mt-6 flex items-center gap-1.5 text-sm font-medium transition-colors group/link",
                    service.accentClass
                  )}
                >
                  Get started
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
