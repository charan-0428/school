"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, MapPin, Clock } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

const serviceOptions = [
  { value: "devops", label: "DevOps & Cloud" },
  { value: "web", label: "Web Development" },
  { value: "app", label: "App Development" },
  { value: "other", label: "Other / Not Sure" },
];

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@ownapp.dev",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
  },
  {
    icon: MapPin,
    label: "We Work",
    value: "Globally, Remote-first",
  },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight mb-4">
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Together</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Tell us about your project and we&apos;ll get back to you within 24 hours with
            a tailored proposal.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold text-slate-50 mb-2">Ready to start?</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Whether you&apos;re kicking off a greenfield project or modernising a legacy
                system, we&apos;d love to hear from you.
              </p>
              <div className="space-y-5">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 font-medium">{item.label}</div>
                        <div className="text-slate-200 text-sm font-medium">{item.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mini stack highlight */}
            <div className="glass rounded-2xl p-6 border border-emerald-500/10">
              <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
                Why teams choose us
              </p>
              {[
                "Full-stack engineering under one roof",
                "Transparent, agile delivery process",
                "Production-grade quality from day one",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 mb-2 last:mb-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-50 mb-2">
                    Message received!
                  </h3>
                  <p className="text-slate-400 text-sm max-w-sm">
                    Thanks for reaching out. We&apos;ll be in touch within 24 hours with
                    next steps.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-blue-400 text-sm hover:text-blue-300 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  {/* Honeypot */}
                  <input type="text" name="website" className="hidden" tabIndex={-1} />

                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Full Name <span className="text-blue-400">*</span>
                      </label>
                      <input
                        {...register("name")}
                        type="text"
                        placeholder="Jane Smith"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl bg-slate-800/50 border text-slate-50 placeholder:text-slate-600 text-sm",
                          "focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all",
                          errors.name ? "border-red-500/50" : "border-white/10"
                        )}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        Email Address <span className="text-blue-400">*</span>
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="jane@company.com"
                        className={cn(
                          "w-full px-4 py-3 rounded-xl bg-slate-800/50 border text-slate-50 placeholder:text-slate-600 text-sm",
                          "focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all",
                          errors.email ? "border-red-500/50" : "border-white/10"
                        )}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Service Type <span className="text-blue-400">*</span>
                    </label>
                    <select
                      {...register("service")}
                      className={cn(
                        "w-full px-4 py-3 rounded-xl bg-slate-800/50 border text-slate-50 text-sm",
                        "focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all",
                        "appearance-none cursor-pointer",
                        errors.service ? "border-red-500/50" : "border-white/10"
                      )}
                      defaultValue=""
                    >
                      <option value="" disabled className="bg-slate-900">
                        Select a service...
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-slate-900">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.service.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Message <span className="text-blue-400">*</span>
                    </label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      className={cn(
                        "w-full px-4 py-3 rounded-xl bg-slate-800/50 border text-slate-50 placeholder:text-slate-600 text-sm resize-none",
                        "focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all",
                        errors.message ? "border-red-500/50" : "border-white/10"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Error alert */}
                  {status === "error" && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Something went wrong. Please try again or email us directly.
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={cn(
                      "w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl",
                      "bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm",
                      "transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/30",
                      "disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
                    )}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
