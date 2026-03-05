"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  GitBranch,
  MessageSquare,
  Globe,
  Layers,
  Code2,
  Database,
  Coffee,
  Server,
  Terminal,
  Cpu,
  Braces,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Category = "all" | "devops" | "frontend" | "backend";
type TechColor = "blue" | "emerald" | "violet";

const technologies: {
  name: string;
  icon: React.ElementType;
  category: Exclude<Category, "all">;
  color: TechColor;
  size: "large" | "medium" | "small";
  description: string;
}[] = [
  // DevOps
  {
    name: "GCP",
    icon: Cloud,
    category: "devops",
    color: "blue",
    size: "large",
    description: "Cloud Platform",
  },
  {
    name: "CI/CD",
    icon: GitBranch,
    category: "devops",
    color: "blue",
    size: "medium",
    description: "Pipeline Automation",
  },
  {
    name: "Message Brokers",
    icon: MessageSquare,
    category: "devops",
    color: "blue",
    size: "medium",
    description: "Kafka · RabbitMQ",
  },
  // Frontend
  {
    name: "React",
    icon: Layers,
    category: "frontend",
    color: "emerald",
    size: "large",
    description: "UI Library",
  },
  {
    name: "Angular",
    icon: Globe,
    category: "frontend",
    color: "emerald",
    size: "medium",
    description: "Enterprise Framework",
  },
  {
    name: "TypeScript",
    icon: Code2,
    category: "frontend",
    color: "emerald",
    size: "medium",
    description: "Typed JavaScript",
  },
  {
    name: "JavaScript",
    icon: Braces,
    category: "frontend",
    color: "emerald",
    size: "small",
    description: "Web Language",
  },
  // Backend
  {
    name: "Java",
    icon: Coffee,
    category: "backend",
    color: "violet",
    size: "large",
    description: "Enterprise Language",
  },
  {
    name: "Spring",
    icon: Server,
    category: "backend",
    color: "violet",
    size: "medium",
    description: "Java Framework",
  },
  {
    name: "Python",
    icon: Terminal,
    category: "backend",
    color: "violet",
    size: "medium",
    description: "Scripting & AI",
  },
  {
    name: "Node.js",
    icon: Cpu,
    category: "backend",
    color: "violet",
    size: "medium",
    description: "JS Runtime",
  },
  {
    name: ".NET",
    icon: Layers,
    category: "backend",
    color: "violet",
    size: "medium",
    description: "Microsoft Platform",
  },
  {
    name: "SQL",
    icon: Database,
    category: "backend",
    color: "violet",
    size: "small",
    description: "Relational DB",
  },
];

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All Technologies" },
  { key: "devops", label: "DevOps" },
  { key: "frontend", label: "Web & Frontend" },
  { key: "backend", label: "Backend & Enterprise" },
];

const colorMap = {
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/20 hover:border-blue-500/50",
    icon: "text-blue-400",
    badge: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    glow: "hover:shadow-blue-500/10",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20 hover:border-emerald-500/50",
    icon: "text-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    glow: "hover:shadow-emerald-500/10",
  },
  violet: {
    bg: "bg-violet-500/10",
    border: "border-violet-500/20 hover:border-violet-500/50",
    icon: "text-violet-400",
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/20",
    glow: "hover:shadow-violet-500/10",
  },
};

export default function Expertise() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? technologies
      : technologies.filter((t) => t.category === activeCategory);

  return (
    <section id="expertise" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
            Technical Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight mb-4">
            The Stack
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Battle-tested technologies, chosen for scale, reliability, and developer
            experience.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                activeCategory === cat.key
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                  : "glass text-slate-400 hover:text-slate-200 hover:bg-white/5"
              )}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Bento grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filtered.map((tech, i) => {
            const Icon = tech.icon;
            const colors = colorMap[tech.color];
            const isLarge = tech.size === "large";

            return (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className={cn(
                  "glass rounded-2xl p-6 flex flex-col gap-3 cursor-default",
                  "border hover:shadow-xl transition-all duration-300",
                  colors.border,
                  colors.glow,
                  isLarge && "lg:col-span-1 lg:row-span-1"
                )}
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    colors.bg
                  )}
                >
                  <Icon className={cn("w-6 h-6", colors.icon)} />
                </div>
                <div>
                  <h3 className="text-slate-50 font-bold text-base">{tech.name}</h3>
                  <p className="text-slate-500 text-xs mt-0.5">{tech.description}</p>
                </div>
                <span
                  className={cn(
                    "self-start px-2 py-0.5 rounded text-xs font-medium border capitalize",
                    colors.badge
                  )}
                >
                  {tech.category === "frontend" ? "Web" : tech.category}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Team legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-12 grid sm:grid-cols-3 gap-4"
        >
          {[
            { label: "DevOps", color: "blue", tech: "GCP · CI/CD · Message Brokers" },
            { label: "Web & Frontend", color: "emerald", tech: "React · Angular · TS · JS" },
            { label: "Backend & Enterprise", color: "violet", tech: "Java · Spring · .NET · Python · SQL" },
          ].map((row) => (
            <div
              key={row.label}
              className={cn(
                "glass rounded-xl p-4 border",
                row.color === "blue"
                  ? "border-blue-500/20"
                  : row.color === "emerald"
                  ? "border-emerald-500/20"
                  : "border-violet-500/20"
              )}
            >
              <div
                className={cn(
                  "text-xs font-bold uppercase tracking-wider mb-1",
                  row.color === "blue"
                    ? "text-blue-400"
                    : row.color === "emerald"
                    ? "text-emerald-400"
                    : "text-violet-400"
                )}
              >
                {row.label}
              </div>
              <div className="text-slate-400 text-sm">{row.tech}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
