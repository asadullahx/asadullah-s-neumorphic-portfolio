/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowUp, Github, Heart, HeartHandshake } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="app-footer" className="w-full mt-16 px-4 py-8 border-t border-slate-800/50 bg-[#151518]/40 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Branding copyright */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="font-display font-medium text-xs text-white">
              Asadullah's Control Desk
            </span>
          </div>
          <p className="font-mono text-[9px] text-slate-500 max-w-sm leading-normal">
            Designed entirely matching physical bento grid parameters with premium deep indigo accents. Built to load instantly.
          </p>
        </div>

        {/* Back to top tactile round key */}
        <div className="flex flex-col items-center justify-center gap-1.5">
          <button
            id="btn-footer-back-to-top"
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-400 bg-[#0a0a0c] hover:bg-[#1c1c20] border border-slate-850 hover:border-indigo-500/40 cursor-pointer shadow-md transition-all hover:shadow-indigo-500/[0.06]"
            title="Elevate frequency to top index"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest select-none">
            Elevate
          </span>
        </div>

        {/* Status copyright logs */}
        <div className="text-center md:text-right font-mono text-[10px] text-slate-500 space-y-1">
          <div>
            © {new Date().getFullYear()} • <span className="text-slate-400">Asadullah</span>
          </div>
          <div className="flex items-center justify-center md:justify-end gap-1 text-[9px]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-rose-550 fill-rose-500/20 animate-pulse" />
            <span>in React & Tailwind</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
