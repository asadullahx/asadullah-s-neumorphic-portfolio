/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Github, Linkedin, Twitter, Mail, MapPin, Briefcase, Award, Users, ArrowUpRight } from "lucide-react";
import { GitHubProfile } from "../types";

interface HeroCardProps {
  profile: GitHubProfile;
  onMessageClick: () => void;
}

export default function HeroCard({ profile, onMessageClick }: HeroCardProps) {
  // Check if avatar is default or custom from unsplash
  const isDefaultAvatar = profile.avatar_url && profile.avatar_url.includes("unsplash");

  return (
    <div 
      id="hero-card"
      className="w-full rounded-[2.5rem] p-8 neu-flat border border-slate-800/50 relative flex flex-col justify-between"
    >
      {/* State Status Halo - top-right */}
      <div className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0a0a0c]/50 border border-slate-800/40">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-[9px] font-mono font-medium text-emerald-400 uppercase tracking-wider">
          Sync Online
        </span>
      </div>

      <div className="flex flex-col items-center text-center mt-4">
        {/* Profile/Avatar Frame - Modern Bento Rounding */}
        <div className="w-32 h-32 rounded-full p-1.5 bg-slate-800/20 border border-slate-850/50 flex items-center justify-center mb-5 relative group">
          <div className="w-full h-full rounded-full overflow-hidden border border-slate-700/30 shadow-lg hover:scale-105 transition-transform duration-300">
            <img
              id="hero-avatar"
              src={profile.avatar_url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=260"}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
          {/* Subtle overlay */}
          <div className="absolute inset-1.5 rounded-full pointer-events-none border border-indigo-500/20 glow-box-cyan-inset opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Identity block */}
        <div className="mb-6">
          <h2 id="hero-name" className="font-display font-bold text-2xl text-white tracking-tight leading-none mb-1">
            {profile.name || "Asadullah"}
          </h2>
          <p id="hero-title" className="font-mono text-xs text-indigo-400 mt-2 tracking-wide font-medium flex items-center justify-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
            {profile.company || "Full Stack Engineer"}
          </p>
          <p id="hero-bio" className="text-xs text-slate-400 mt-4 px-2 line-clamp-3 leading-relaxed">
            {profile.bio || "Crafting high-fidelity interactive user interfaces and robust server components."}
          </p>
        </div>

        {/* Location & Details Inset Box */}
        <div id="hero-details-box" className="w-full rounded-2xl p-4 mb-6 bg-[#0a0a0c]/40 border border-slate-800/40 flex flex-col gap-25 text-left">
          {profile.location && (
            <div className="flex items-center gap-2.5 text-xs text-slate-400 font-mono">
              <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
              <span className="truncate">{profile.location}</span>
            </div>
          )}
          <div className="flex items-center gap-2.5 text-xs text-slate-400 font-mono">
            <Award className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Open Source Dev</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-400 font-mono">
            <Users className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>{profile.followers} Followers • {profile.following} Following</span>
          </div>
        </div>

        {/* Message Button - Matches beautiful solid indigo bento button */}
        <button
          id="btn-hero-message"
          onClick={onMessageClick}
          className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-display font-medium text-xs transition-all duration-300 cursor-pointer shadow-lg shadow-indigo-600/20 active:scale-[98%] text-center tracking-wider uppercase font-semibold border border-indigo-500/30"
        >
          Message Console
        </button>
      </div>

      {/* Tactile Circular Social Buttons */}
      <div id="hero-social-links" className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-slate-800/50">
        {[
          { icon: Github, link: `https://github.com/${profile.login}`, id: "link-github" },
          { icon: Linkedin, link: "https://linkedin.com", id: "link-linkedin" },
          { icon: Twitter, link: "https://twitter.com", id: "link-twitter" },
          { icon: Mail, link: "mailto:f2023408127@umt.edu.pk", id: "link-mail" },
        ].map((social, idx) => (
          <a
            key={idx}
            id={social.id}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 neu-btn cursor-pointer"
          >
            <social.icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    </div>
  );
}
