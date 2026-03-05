"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 12, suffix: "+", label: "Technologies Mastered" },
  { value: 5, suffix: "", label: "Years of Engineering" },
];

const pillars = [
  "Cloud-native architecture",
  "Agile delivery methodology",
  "Security-first engineering",
  "Performance-obsessed teams",
];

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-24 lg:py-32">
      {/* Section divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-blue-500/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight leading-tight mb-6">
              Engineering that{" "}
              <span className="gradient-text">bridges the gap</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              We are a software engineering consultancy that bridges the gap between
              complex business problems and scalable, production-grade solutions. From
              cloud infrastructure to mobile-first experiences, we partner with
              startups and enterprises to ship software that lasts.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Our cross-functional teams bring together deep technical expertise across
              DevOps, full-stack web, and enterprise backend — so you get a single,
              cohesive partner for your entire digital stack.
            </p>

            <ul className="space-y-3">
              {pillars.map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right — stats */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-8 flex items-center gap-6 hover:border-blue-500/20 transition-colors group"
              >
                <div className="text-5xl sm:text-6xl font-extrabold text-slate-50 tabular-nums min-w-[6rem]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    inView={inView}
                  />
                </div>
                <div>
                  <div className="text-slate-300 font-semibold text-lg">{stat.label}</div>
                  <div className="w-8 h-0.5 bg-blue-500 mt-2 group-hover:w-16 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
