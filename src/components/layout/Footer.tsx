"use client";

import { Zap } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-blue-500 flex items-center justify-center">
            <Zap className="w-3 h-3 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-slate-50">
            Own<span className="text-blue-400">App</span>
          </span>
        </div>
        <p className="text-slate-500 text-sm">
          © {year} OwnApp. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-slate-500">
          <button
            onClick={() =>
              document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-slate-300 transition-colors"
          >
            About
          </button>
          <button
            onClick={() =>
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-slate-300 transition-colors"
          >
            Services
          </button>
          <button
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-slate-300 transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
}
