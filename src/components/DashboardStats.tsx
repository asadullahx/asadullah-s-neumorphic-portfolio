/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Plus, Minus, X, Check, SlidersHorizontal, Info, Target, Cpu } from "lucide-react";
import { defaultSkills } from "../data/mockData";
import { Skill } from "../types";

interface DashboardStatsProps {
  selectedSkill: Skill | null;
  onSkillSelect: (skill: Skill | null) => void;
  showForks: boolean;
  onToggleForks: () => void;
  sortByStars: boolean;
  onToggleSort: () => void;
  ambientGlow: boolean;
  onToggleGlow: () => void;
  compactCards: boolean;
  onToggleCompact: () => void;
}

export default function DashboardStats({
  selectedSkill,
  onSkillSelect,
  showForks,
  onToggleForks,
  sortByStars,
  onToggleSort,
  ambientGlow,
  onToggleGlow,
  compactCards,
  onToggleCompact,
}: DashboardStatsProps) {
  // Local editable skill values to let the user play with the equalizer!
  const [skills, setSkills] = useState<Skill[]>(defaultSkills);

  // Increase/Decrease skill level of selected or hovered skill
  const adjustSkillLevel = (id: string, amount: number) => {
    setSkills(prev =>
      prev.map(s => {
        if (s.id === id) {
          const newVal = Math.min(100, Math.max(20, s.level + amount));
          // If this is the active filter skill, trigger state change
          if (selectedSkill?.id === id) {
            onSkillSelect({ ...s, level: newVal });
          }
          return { ...s, level: newVal };
        }
        return s;
      })
    );
  };

  // Calculate matching core average
  const averageLevel = Math.round(
    skills.reduce((sum, s) => sum + s.level, 0) / skills.length
  );

  // Circular gauge calculations
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (averageLevel / 100) * circumference;

  return (
    <div id="dashboard-stats" className="w-full rounded-[2.5rem] p-8 bg-[#151518] border border-slate-800/50 shadow-xl relative">
      <div className="flex items-center justify-between mb-8 pb-5 border-b border-slate-800/60">
        <h3 className="font-display font-medium text-sm text-white flex items-center gap-2.5 uppercase tracking-widest">
          <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
          Skills Equalizer & Control Desk
        </h3>
        <span className="text-[10px] uppercase font-mono px-3 py-1 rounded-full bg-[#0a0a0c] text-indigo-400 border border-slate-800/50">
          Core Desk v3
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SECTION 1: Equalizer Volume Bars (Matches top middle in image) */}
        <div id="equalizer-panel" className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono font-medium text-slate-300 mb-1 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-indigo-400" />
              Fidelity Spectrum (Click to filter projects)
            </h4>
            <p className="text-[10px] text-slate-500 mb-6 leading-relaxed">
              Click a frequency slider to highlight corresponding repository dialects. Use +/- to adjust volume values.
            </p>
          </div>

          {/* Equalizer Grid */}
          <div className="flex justify-between items-end h-44 px-5 py-4 rounded-2xl bg-[#0a0a0c]/50 border border-slate-800/40 gap-3">
            {skills.map((skill) => {
              const isFiltered = selectedSkill?.id === skill.id;
              // Normalize level to segments
              const totalSegments = 10;
              const activeSegments = Math.round((skill.level / 100) * totalSegments);

              return (
                <div
                  key={skill.id}
                  className="flex flex-col items-center justify-end h-full flex-1 group cursor-pointer"
                  onClick={() => onSkillSelect(isFiltered ? null : skill)}
                >
                  {/* Vertical Track Cylinder */}
                  <div className={`relative w-4 sm:w-5 h-28 rounded-full flex flex-col justify-end p-0.5 transition-all duration-300 ${
                    isFiltered ? "bg-black/40 ring-1 ring-indigo-500" : "bg-slate-900/40 border border-slate-800/20"
                  }`}>
                    {/* Glowing segments */}
                    <div
                      className="w-full rounded-full transition-all duration-300 relative"
                      style={{
                        height: `${skill.level}%`,
                        background: isFiltered 
                          ? "linear-gradient(to top, #4f46e5, #818cf8)" 
                          : "linear-gradient(to top, rgba(79,70,229,0.3) 0%, #6366f1 100%)",
                        boxShadow: isFiltered 
                          ? "0 0 12px rgba(99, 102, 241, 0.6)" 
                          : "0 0 6px rgba(79, 70, 229, 0.2)",
                      }}
                    />
                    
                    {/* Hover Level Marker */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950 border border-slate-800 text-[8px] font-mono font-bold text-indigo-400 px-1 rounded shadow-md z-10">
                      {skill.level}%
                    </div>
                  </div>

                  {/* Skill Tag */}
                  <span className={`text-[9px] font-mono mt-2.5 text-center truncate w-full ${
                    isFiltered ? "text-indigo-400 font-bold" : "text-slate-500 group-hover:text-white"
                  }`}>
                    {skill.name.split(" ")[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: Tactile Buttons & Knobs (Matches top right column in image) */}
        <div id="tactile-knobs-panel" className="lg:col-span-3 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono font-medium text-slate-300 mb-1.5">
              Filter Modulators
            </h4>
            <p className="text-[10px] text-slate-500 mb-5 leading-relaxed">
              Physical trigger sockets controlling the structural matrix.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Knob 1: Increase Skill Value */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Amplify</span>
              <button
                id="btn-knob-amplify"
                onClick={() => selectedSkill && adjustSkillLevel(selectedSkill.id, 5)}
                disabled={!selectedSkill}
                className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-all cursor-pointer ${
                  !selectedSkill 
                    ? "opacity-30 bg-slate-950 text-slate-700 border border-slate-900" 
                    : "bg-[#1c1c22] text-indigo-400 border border-slate-700/50 hover:bg-[#252530] hover:text-white"
                }`}
                title="Swell currently active skill index by 5%"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Knob 2: Decrease Skill Value */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Attenuate</span>
              <button
                id="btn-knob-attenuate"
                onClick={() => selectedSkill && adjustSkillLevel(selectedSkill.id, -5)}
                disabled={!selectedSkill}
                className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-all cursor-pointer ${
                  !selectedSkill 
                    ? "opacity-30 bg-slate-950 text-slate-700 border border-slate-900" 
                    : "bg-[#1c1c22] text-amber-500 border border-slate-700/50 hover:bg-[#252530] hover:text-white"
                }`}
                title="Attenuate currently active skill index by 5%"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Knob 3: Clear Selection Filter */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Kill Track</span>
              <button
                id="btn-knob-kill"
                onClick={() => onSkillSelect(null)}
                disabled={!selectedSkill}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  !selectedSkill 
                    ? "opacity-30 bg-slate-950 text-slate-700 border border-slate-900" 
                    : "bg-[#1c1c22] text-rose-500 border border-slate-700/50 hover:bg-[#252530] hover:text-white"
                }`}
                title="Kill active frequency alignment"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Knob 4: Fork Toggle indicator */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Forks Core</span>
              <button
                id="btn-knob-forks"
                onClick={onToggleForks}
                className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                  showForks 
                    ? "bg-[#0a0a0c] text-indigo-400 border border-indigo-500/40 ring-1 ring-indigo-500/20" 
                    : "bg-[#1c1c22] border border-slate-800 text-slate-400 hover:text-white"
                }`}
                title={showForks ? "Hiding GitHub Forks" : "Exposing GitHub Forks"}
              >
                <Check className={`w-3.5 h-3.5 transition-transform ${showForks ? "scale-110" : "scale-100"}`} />
              </button>
            </div>
          </div>

          <div id="filter-tracker-footer" className="mt-4 p-2 rounded-xl bg-[#0a0a0c]/60 border border-slate-850/50 flex items-center gap-1.5 justify-center min-h-[36px]">
            {selectedSkill ? (
              <span className="text-[9px] font-mono text-slate-400">
                Aligning: <strong className="text-indigo-400">{selectedSkill.name}</strong>
              </span>
            ) : (
              <span className="text-[9px] font-mono text-slate-500 italic">No Dialect Aligned</span>
            )}
          </div>
        </div>

        {/* SECTION 3: Circular Score Indicator (Exact match for right-side visual in image) */}
        <div id="affinity-core-panel" className="lg:col-span-3 flex flex-col justify-between items-center bg-[#0e0e11]/55 rounded-[2rem] p-6 border border-slate-800/40">
          <div className="text-center w-full">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#818cf8] mb-1 flex items-center justify-center gap-1.5">
              <Target className="w-3 h-3 text-[#818cf8]" />
              Affinity Core
            </h4>
          </div>

          {/* Interactive Radial Gauge */}
          <div className="relative w-28 h-28 flex items-center justify-center mt-2">
            <svg className="w-full h-full transform -rotate-90">
              {/* Outer shadow / Track */}
              <circle
                cx="56"
                cy="56"
                r="44"
                className="stroke-[#0a0a0c]/60 fill-none"
                strokeWidth="12"
              />
              <circle
                cx="56"
                cy="56"
                r="44"
                className="stroke-[#0e0e11] fill-none"
                strokeWidth="8"
              />
              {/* Active level progress */}
              <circle
                cx="56"
                cy="56"
                r="44"
                className="stroke-indigo-500 fill-none transition-all duration-500 ease-out"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{
                  filter: "drop-shadow(0 0 4px rgba(99, 102, 241, 0.4))",
                }}
              />
            </svg>
            
            {/* Center score readout */}
            <div className="absolute flex flex-col items-center">
              <span className="font-mono font-bold text-lg text-white leading-none">
                {averageLevel}%
              </span>
              <span className="text-[7px] font-mono uppercase tracking-widest text-indigo-400 mt-1 font-semibold select-none">
                Spectrum
              </span>
            </div>
          </div>

          <div className="text-[8px] font-mono text-slate-500 text-center mt-2 max-w-[124px] uppercase tracking-wide leading-relaxed">
            Mean competency matrix level across frequencies.
          </div>
        </div>
      </div>

      {/* SECTION 4: Dual Multi-Switch Controllers (Matches bottom controls in image) */}
      <div id="dual-switches-panel" className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-800/60">
        {/* Toggle 1: Recency / Priority */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#0a0a0c]/40 border border-slate-800/40">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">Sort Pipeline</span>
            <span className="text-[8px] text-slate-500 mt-1">{sortByStars ? "Priority alignment (Stars)" : "Chronological (Recency)"}</span>
          </div>
          <button
            id="toggle-sort"
            onClick={onToggleSort}
            className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer flex items-center relative ${
              sortByStars ? "bg-indigo-650/15 border border-indigo-500/30" : "bg-[#0a0a0c] border border-slate-800"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full transition-all duration-300 shadow flex items-center justify-center ${
                sortByStars 
                  ? "translate-x-7 bg-indigo-500 shadow-indigo-500/45" 
                  : "translate-x-0 bg-slate-600"
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full bg-white opacity-40`} />
            </div>
          </button>
        </div>

        {/* Toggle 2: Ambient Glow */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#0a0a0c]/40 border border-slate-800/40">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">Ambient Glow</span>
            <span className="text-[8px] text-slate-500 mt-1">{ambientGlow ? "Radiative Fields ON" : "Radiative Fields OFF"}</span>
          </div>
          <button
            id="toggle-glow"
            onClick={onToggleGlow}
            className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer flex items-center relative ${
              ambientGlow ? "bg-indigo-650/15 border border-indigo-500/30" : "bg-[#0a0a0c] border border-slate-800"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full transition-all duration-300 shadow flex items-center justify-center ${
                ambientGlow 
                  ? "translate-x-7 bg-indigo-500 shadow-indigo-500/45" 
                  : "translate-x-0 bg-slate-600"
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full bg-white opacity-40`} />
            </div>
          </button>
        </div>

        {/* Toggle 3: Card Density */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#0a0a0c]/40 border border-slate-800/40">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">Card Density</span>
            <span className="text-[8px] text-slate-500 mt-1">{compactCards ? "Compact Micro Layout" : "Full Context Details"}</span>
          </div>
          <button
            id="toggle-density"
            onClick={onToggleCompact}
            className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer flex items-center relative ${
              compactCards ? "bg-indigo-650/15 border border-indigo-500/30" : "bg-[#0a0a0c] border border-slate-800"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full transition-all duration-300 shadow flex items-center justify-center ${
                compactCards 
                  ? "translate-x-7 bg-indigo-500 shadow-indigo-500/45" 
                  : "translate-x-0 bg-slate-600"
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full bg-white opacity-40`} />
            </div>
          </button>
        </div>

        {/* Tactile Closed/Open State Display (Matches bottom right in image) */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#0a0a0c]/40 border border-slate-800/40 relative">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">Open To Hire</span>
            <span className="text-[8px] text-emerald-400 animate-pulse font-mono tracking-widest uppercase font-semibold">● Ready</span>
          </div>
          <div className="flex gap-1.5 items-center bg-[#0a0a0c] px-2.5 py-1.5 rounded-lg border border-slate-800/50 relative">
            <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider">OPEN</span>
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping opacity-60 absolute" />
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 border border-indigo-400 relative" />
          </div>
        </div>
      </div>
    </div>
  );
}
