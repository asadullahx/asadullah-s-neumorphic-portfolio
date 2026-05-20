/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Search, Star, GitFork, ExternalLink, Calendar, Code2, Sparkles, FilterX, HelpCircle } from "lucide-react";
import { GitHubRepo, Skill } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface RepoGridProps {
  repos: GitHubRepo[];
  selectedSkill: Skill | null;
  showForks: boolean;
  sortByStars: boolean;
  ambientGlow: boolean;
  compactCards: boolean;
  onClearSkillFilter: () => void;
}

export default function RepoGrid({
  repos,
  selectedSkill,
  showForks,
  sortByStars,
  ambientGlow,
  compactCards,
  onClearSkillFilter,
}: RepoGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  // Extract all programming languages seen in the repo list
  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    repos.forEach(repo => {
      if (repo.language) {
        langs.add(repo.language);
      }
    });
    return Array.from(langs);
  }, [repos]);

  // Handle repository filtering logic
  const filteredAndSortedRepos = useMemo(() => {
    let result = [...repos];

    // 1. Filter out Forks if requested
    if (!showForks) {
      result = result.filter(repo => !repo.fork);
    }

    // 2. Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        repo =>
          repo.name.toLowerCase().includes(q) ||
          (repo.description && repo.description.toLowerCase().includes(q))
      );
    }

    // 3. Filter by Language pill
    if (selectedLanguage) {
      result = result.filter(repo => repo.language === selectedLanguage);
    }

    // 4. Filter by Equalizer Skill selection
    if (selectedSkill) {
      const skillKeyword = selectedSkill.name.toLowerCase();
      // Heuristic to match skills to repo profiles
      result = result.filter(repo => {
        const topics = repo.topics || [];
        const hasTopic = topics.some(t => t.toLowerCase().includes(skillKeyword) || skillKeyword.includes(t.toLowerCase()));
        const hasName = repo.name.toLowerCase().includes(skillKeyword) || skillKeyword.includes(repo.name.toLowerCase());
        const hasLang = repo.language && (repo.language.toLowerCase().includes(skillKeyword) || skillKeyword.includes(repo.language.toLowerCase()));
        const hasDesc = repo.description && repo.description.toLowerCase().includes(skillKeyword);
        
        // Match specific mappings
        if (skillKeyword.includes("ui") || skillKeyword.includes("design")) {
          return hasTopic || hasName || hasDesc || (repo.language === "CSS" || repo.language === "SCSS" || repo.language === "HTML");
        }
        if (skillKeyword.includes("react")) {
          return hasTopic || hasName || hasDesc || topics.includes("react") || topics.includes("tailwind");
        }
        if (skillKeyword.includes("node") || skillKeyword.includes("express")) {
          return hasTopic || hasName || hasDesc || repo.language === "TypeScript" || repo.language === "JavaScript" || topics.includes("backend");
        }
        if (skillKeyword.includes("docker") || skillKeyword.includes("devops")) {
          return hasTopic || hasName || hasDesc || topics.includes("docker") || topics.includes("devops") || topics.includes("monitor");
        }
        if (skillKeyword.includes("python") || skillKeyword.includes("ai")) {
          return hasTopic || hasName || hasDesc || repo.language === "Python" || topics.includes("gemini-api") || topics.includes("ai-agent");
        }

        return hasTopic || hasName || hasLang || hasDesc;
      });
    }

    // 5. Sort by stars vs recency
    if (sortByStars) {
      result.sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else {
      result.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
    }

    return result;
  }, [repos, searchQuery, selectedLanguage, selectedSkill, showForks, sortByStars]);

  // Format timestamp nicely
  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  // Assign distinct language track colors
  const getLanguageColor = (lang: string | null) => {
    if (!lang) return "bg-slate-600";
    const mapped: Record<string, string> = {
      TypeScript: "bg-indigo-400 shadow-indigo-400/40",
      JavaScript: "bg-amber-400 shadow-amber-400/40",
      HTML: "bg-orange-500 shadow-orange-500/40",
      CSS: "bg-pink-400 shadow-pink-400/40",
      Python: "bg-teal-400 shadow-teal-400/40",
      Vue: "bg-emerald-400 shadow-emerald-400/40",
    };
    return mapped[lang] || "bg-indigo-500 shadow-indigo-500/40";
  };

  return (
    <div id="repositories-section" className="w-full flex flex-col gap-6 scroll-mt-24">
      
      {/* Search Bar Block - Matches middle center recessed bar in photo */}
      <div id="repo-search-controls" className="w-full rounded-[2rem] p-6 bg-[#151518] border border-slate-800/50 shadow-xl flex flex-col md:flex-row gap-4 items-center">
        {/* Recessed custom input bar */}
        <div className="relative flex-1 w-full rounded-xl bg-[#0a0a0c] border border-slate-800/50 p-0.5">
          <div className="relative flex items-center h-11 rounded-xl">
            <Search className="absolute left-4 w-4 h-4 text-slate-500" />
            <input
              id="input-repo-search"
              type="text"
              placeholder="Search repositories matrix..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 h-full bg-transparent text-sm text-white focus:outline-none placeholder-slate-600 font-mono"
            />
            {searchQuery && (
              <button
                id="btn-search-clear"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-xs font-mono text-indigo-450 hover:text-white cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Tactile language switches (Filtered segmented pills in row design) */}
        <div id="repo-language-filters" className="flex flex-wrap gap-2 items-center justify-start max-w-full md:max-w-md">
          <button
            id="btn-lang-all"
            onClick={() => setSelectedLanguage(null)}
            className={`px-3 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
              selectedLanguage === null 
                ? "bg-[#0a0a0c] text-indigo-400 font-bold border-indigo-500/30 ring-1 ring-indigo-500/10" 
                : "bg-[#1c1c20]/60 text-slate-400 border-slate-800/50 hover:text-white hover:bg-[#1c1c20]"
            }`}
          >
            All Tracks
          </button>
          
          {availableLanguages.slice(0, 4).map((lang) => (
            <button
              key={lang}
              id={`btn-lang-${lang.toLowerCase()}`}
              onClick={() => setSelectedLanguage(lang === selectedLanguage ? null : lang)}
              className={`px-3 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 border ${
                lang === selectedLanguage 
                  ? "bg-[#0a0a0c] text-indigo-400 font-bold border-indigo-500/30 ring-1 ring-indigo-500/10" 
                  : "bg-[#1c1c20]/60 text-slate-400 border-slate-800/50 hover:text-white hover:bg-[#1c1c20]"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${getLanguageColor(lang)}`} />
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Header & Active Filters display */}
      <div className="flex items-center justify-between px-2">
        <h3 id="projects-found-heading" className="font-display font-medium text-white flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          Repositories ({filteredAndSortedRepos.length})
        </h3>

        {/* Clear filters trigger if active */}
        {(selectedSkill || searchQuery || selectedLanguage) && (
          <button
            id="btn-reset-all-filters"
            onClick={() => {
              onClearSkillFilter();
              setSearchQuery("");
              setSelectedLanguage(null);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 text-[10px] font-mono text-indigo-400 hover:text-white bg-[#151518] border border-slate-800 hover:border-slate-700/60 rounded-xl cursor-pointer transition-all"
          >
            <FilterX className="w-3 h-3" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid of Repositories */}
      <AnimatePresence mode="popLayout">
        {filteredAndSortedRepos.length === 0 ? (
          <motion.div
            id="empty-repos-state"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full rounded-[2rem] p-12 bg-[#151518] border border-slate-800/50 shadow-xl text-center flex flex-col items-center justify-center gap-3"
          >
            <HelpCircle className="w-10 h-10 text-slate-750 animate-bounce" />
            <span className="font-display text-sm font-medium text-slate-300">
              No matching repositories in this signal band
            </span>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              We couldn't locate any projects matching your current query or frequency filter parameters. Try clearing some controls and settings above!
            </p>
          </motion.div>
        ) : (
          <motion.div
            id="repos-grid-container"
            layout
            className={`grid gap-6 ${
              compactCards 
                ? "grid-cols-1 md:grid-cols-2" 
                : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
            }`}
          >
            {filteredAndSortedRepos.map((repo) => (
              <motion.article
                id={`repo-card-${repo.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                key={repo.id}
                className={`rounded-[2rem] p-6 border transition-all duration-300 relative group flex flex-col justify-between ${
                  ambientGlow
                    ? "bg-[#151518] border-indigo-500/20 shadow-lg shadow-indigo-500/[0.02] hover:shadow-indigo-500/[0.08] hover:border-indigo-500/40"
                    : "bg-[#151518] border-slate-800/50 hover:border-slate-700/60 shadow-md"
                }`}
              >
                {/* Glowing indigo line indicator if repository has higher stars count */}
                {repo.stargazers_count >= 30 && (
                  <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_8px_rgba(99,102,241,0.5)] animate-pulse" />
                )}

                <div>
                  {/* Card Title & Link */}
                  <div className="flex items-start justify-between gap-4 mb-2.5">
                    <h4 className="font-display font-medium text-white text-base tracking-tight leading-snug group-hover:text-indigo-400 transition-colors truncate">
                      {repo.name.replace(/-/g, " ")}
                    </h4>
                    
                    <a
                      id={`repo-link-${repo.id}`}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-400 bg-[#0a0a0c] border border-slate-800 hover:border-indigo-500/40 shrink-0 cursor-pointer transition-all"
                      title="Expose Source Code"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Compact Description or standard detail */}
                  <p className={`text-slate-400 leading-relaxed text-xs mb-4 ${
                    compactCards ? "line-clamp-2" : "line-clamp-3 min-h-[54px]"
                  }`}>
                    {repo.description || "Synthesizing dynamic custom functionalities and scalable microservice frameworks currently."}
                  </p>

                  {/* Tags / Topics (Only if NOT compact mode & topics exist) */}
                  {!compactCards && repo.topics && repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {repo.topics.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="px-2.5 py-1 rounded-lg text-[9px] font-mono font-medium tracking-tight bg-[#0a0a0c] text-indigo-300 border border-slate-800/60"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between pt-3.5 border-t border-slate-850/60 text-[10px] font-mono text-slate-500 mt-2">
                  <div className="flex items-center gap-3">
                    {/* Primary Dialect / Lang */}
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)}`} />
                      <span className="text-slate-400 font-medium">{repo.language || "TypeScript"}</span>
                    </div>

                    {/* Recency stamp */}
                    {!compactCards && (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-slate-600" />
                        <span>{formatDate(repo.updated_at)}</span>
                      </div>
                    )}
                  </div>

                  {/* Stars and Forks widgets */}
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center gap-1 hover:text-amber-400 transition-colors" title="Stargazers">
                      <Star className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-500 transition-colors" />
                      <strong className="text-slate-400 font-semibold">{repo.stargazers_count}</strong>
                    </span>

                    <span className="flex items-center gap-1 hover:text-indigo-400 transition-colors" title="Fork Count">
                      <GitFork className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 transition-colors" />
                      <strong className="text-slate-400 font-semibold">{repo.forks_count}</strong>
                    </span>
                  </div>
                </div>

              </motion.article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
