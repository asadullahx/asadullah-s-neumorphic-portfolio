/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Github, RefreshCw, Settings, Check, AlertCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  githubUsername: string;
  onUsernameChange: (newUsername: string) => void;
  isApiLoading: boolean;
  rateLimitExceeded: boolean;
  isCustomSynced: boolean;
}

export default function Header({
  githubUsername,
  onUsernameChange,
  isApiLoading,
  rateLimitExceeded,
  isCustomSynced,
}: HeaderProps) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [tempUsername, setTempUsername] = useState(githubUsername);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempUsername.trim()) {
      onUsernameChange(tempUsername.trim());
      setShowSaveSuccess(true);
      setTimeout(() => {
        setShowSaveSuccess(false);
        setIsSettingsOpen(false);
      }, 1500);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full mb-8 px-4 py-4 bg-[#0a0a0c]/80 backdrop-blur-md border-b border-slate-800/40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Branding Title */}
        <div 
          id="header-brand"
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-display font-black text-lg shadow-md shadow-indigo-600/30">
            A
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-white leading-none tracking-tight group-hover:text-indigo-400 transition-colors uppercase">
              Asadullah<span className="text-indigo-500">.</span>
            </h1>
            <p className="font-mono text-[9px] text-slate-500 mt-1 uppercase tracking-widest leading-none">
              Bento Portfolio
            </p>
          </div>
        </div>

        {/* Tactical Navigation */}
        <nav id="header-navigation" className="flex items-center gap-1 p-1 bg-[#151518]/65 rounded-full border border-slate-800/50">
          {["Overview", "Control Desk", "Repositories", "Message Console"].map((tab) => {
            let sectionId = "";
            if (tab === "Overview") sectionId = "hero-section";
            if (tab === "Control Desk") sectionId = "dashboard-stats";
            if (tab === "Repositories") sectionId = "repositories-section";
            if (tab === "Message Console") sectionId = "contact-section";

            return (
              <button
                key={tab}
                id={`nav-${tab.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => scrollToSection(sectionId)}
                className="px-4 py-1.5 rounded-full text-xs font-semibold text-slate-400 hover:text-white transition-all cursor-pointer hover:bg-slate-800/40 active:bg-[#0a0a0c]/45"
              >
                {tab}
              </button>
            );
          })}
        </nav>

        {/* Integration Sync Control Desk */}
        <div id="header-sync-controls" className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#151518] border border-slate-800/60 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${rateLimitExceeded ? "bg-amber-400" : isCustomSynced ? "bg-emerald-400" : "bg-indigo-400"}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${rateLimitExceeded ? "bg-amber-500" : isCustomSynced ? "bg-emerald-500" : "bg-indigo-500"}`}></span>
            </span>
            <span className="text-slate-400 font-medium">
              API:{" "}
              <span className={rateLimitExceeded ? "text-amber-400" : isCustomSynced ? "text-emerald-400" : "text-indigo-400"}>
                {rateLimitExceeded ? "Offline Archive" : `@${githubUsername}`}
              </span>
            </span>
          </div>

          <button
            id="btn-settings-toggle"
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
              isSettingsOpen ? "bg-[#0a0a0c] text-indigo-400 border border-slate-700/50" : "bg-[#1c1c22] border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/20"
            }`}
            title="Integrations Control Desk"
          >
            <Settings className={`w-4 h-4 ${isApiLoading ? "animate-spin text-indigo-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* Futuristic Settings Modal Slider */}
      <AnimatePresence>
        {isSettingsOpen && (
          <motion.div
            id="settings-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-20 left-0 right-0 w-full px-4 py-6 bg-[#0a0a0c]/98 stroke-slate-800 border-b border-t border-slate-800/80 shadow-2xl flex justify-center z-50 backdrop-blur-lg"
          >
            <div id="settings-card" className="w-full max-w-lg rounded-[2rem] p-8 bg-[#151518] border border-slate-800/60 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="flex items-center gap-2 font-display font-bold text-sm text-white">
                  <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                  GitHub Automation Sync Pipeline
                </span>
                <button
                  id="btn-settings-close"
                  onClick={() => setIsSettingsOpen(false)}
                  className="w-7 h-7 rounded-lg text-xs font-mono text-slate-400 hover:text-white bg-[#1c1c22] border border-slate-800 flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-5">
                This portfolio features a real-time GitHub integration. Inputting any developer's username instantly connects, updating repositories, descriptions, stars, languages, and profile states dynamically!
              </p>

              {rateLimitExceeded && (
                <div id="settings-ratelimit-alert" className="mb-4 p-3 rounded-lg border border-amber-500/20 bg-amber-500/5 text-xs text-amber-300 flex items-start gap-2 leading-normal">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    <strong>GitHub API Rate-Limit Active:</strong> Unauthenticated queries from this shared staging environment have exceeded limits. Repositories have reverted to our hand-curated offline archive! You can still test different usernames or refresh below.
                  </span>
                </div>
              )}

              <form onSubmit={handleSave} className="flex flex-col gap-4">
                <div className="relative">
                  <label htmlFor="input-github-username" className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">
                    GitHub Handle / Username
                  </label>
                  <div className="relative flex items-center">
                    <Github className="absolute left-3.5 w-4 h-4 text-slate-500" />
                    <input
                      id="input-github-username"
                      type="text"
                      placeholder="e.g., asadullah"
                      value={tempUsername}
                      onChange={(e) => setTempUsername(e.target.value)}
                      className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#0a0a0c] border border-slate-800 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-700 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] font-mono text-slate-500">
                    Saves instantly to physical Storage (LocalStorage)
                  </span>
                  
                  <button
                    id="btn-save-settings"
                    type="submit"
                    disabled={showSaveSuccess || isApiLoading}
                    className={`px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                      showSaveSuccess 
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 border border-emerald-500" 
                        : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-md border border-indigo-500/30"
                    }`}
                  >
                    {showSaveSuccess ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Connected!
                      </>
                    ) : isApiLoading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Attuning...
                      </>
                    ) : (
                      "Apply Connection"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
