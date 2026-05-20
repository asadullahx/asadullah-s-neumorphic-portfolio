/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroCard from "./components/HeroCard";
import DashboardStats from "./components/DashboardStats";
import RepoGrid from "./components/RepoGrid";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

import { GitHubProfile, GitHubRepo, Skill } from "./types";
import { fallbackProfile, fallbackRepos, DEFAULT_GITHUB_USERNAME } from "./data/mockData";
import { Sparkles, Terminal, AlertTriangle, RefreshCw } from "lucide-react";

export default function App() {
  // Load initially stored configurations or fallback to DEFAULT_GITHUB_USERNAME
  const [githubUsername, setGithubUsername] = useState<string>(() => {
    const saved = localStorage.getItem("asadullah_github_username");
    return saved || DEFAULT_GITHUB_USERNAME;
  });

  // State configurations
  const [profile, setProfile] = useState<GitHubProfile>(fallbackProfile);
  const [repos, setRepos] = useState<GitHubRepo[]>(fallbackRepos);
  const [isApiLoading, setIsApiLoading] = useState<boolean>(true);
  const [rateLimitExceeded, setRateLimitExceeded] = useState<boolean>(false);
  const [isCustomSynced, setIsCustomSynced] = useState<boolean>(false);

  // Layout Filters state parameters
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [showForks, setShowForks] = useState<boolean>(false);
  const [sortByStars, setSortByStars] = useState<boolean>(true);
  const [ambientGlow, setAmbientGlow] = useState<boolean>(true);
  const [compactCards, setCompactCards] = useState<boolean>(false);

  // Sync to physical storage when user alters their handle
  const handleUsernameChange = (newUsername: string) => {
    setGithubUsername(newUsername);
    localStorage.setItem("asadullah_github_username", newUsername);
    // Reset skill alignments on swap
    setSelectedSkill(null);
  };

  // Re-sync and pull GitHub profiles
  useEffect(() => {
    let isMounted = true;

    async function fetchGitHubData() {
      setIsApiLoading(true);
      setRateLimitExceeded(false);

      try {
        // Fetch details from GitHub API
        const profileRes = await fetch(`https://api.github.com/users/${githubUsername}`);
        
        if (profileRes.status === 403) {
          throw new Error("RATE_LIMIT_EXCEEDED");
        }
        
        if (!profileRes.ok) {
          throw new Error("USER_NOT_FOUND");
        }

        const profileData = await profileRes.json();

        // Fetch Repositories
        const reposRes = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`);
        
        if (!reposRes.ok) {
          throw new Error("REPOS_NOT_FOUND");
        }

        const reposData = await reposRes.json();

        if (isMounted) {
          setProfile({
            login: profileData.login,
            id: profileData.id,
            avatar_url: profileData.avatar_url,
            name: profileData.name || profileData.login,
            company: profileData.company || "Full Stack Developer",
            blog: profileData.blog,
            location: profileData.location || "Earth Integrated",
            bio: profileData.bio || "Crafting rich, interactive web modules and high-fidelity custom backends.",
            public_repos: profileData.public_repos,
            followers: profileData.followers,
            following: profileData.following,
            created_at: profileData.created_at,
          });

          // Map repos to expected shape
          const mappedRepos = reposData.map((r: any) => ({
            id: r.id,
            name: r.name,
            full_name: r.full_name,
            html_url: r.html_url,
            description: r.description,
            fork: r.fork,
            stargazers_count: r.stargazers_count,
            forks_count: r.forks_count,
            language: r.language,
            updated_at: r.updated_at,
            homepage: r.homepage,
            topics: r.topics || [],
          }));

          setRepos(mappedRepos);
          setIsCustomSynced(true);
          setRateLimitExceeded(false);
        }
      } catch (err: any) {
        console.warn("GitHub fetch completed with error, reverting to offline cache fallback:", err);
        
        if (isMounted) {
          if (err.message === "RATE_LIMIT_EXCEEDED") {
            setRateLimitExceeded(true);
          }
          
          setIsCustomSynced(false);
          // Load robust offline templates
          setProfile({
            ...fallbackProfile,
            name: githubUsername.toLowerCase() === "asadullah" ? "Asadullah" : githubUsername,
            login: githubUsername,
          });
          setRepos(fallbackRepos);
        }
      } finally {
        if (isMounted) {
          setIsApiLoading(false);
        }
      }
    }

    fetchGitHubData();

    return () => {
      isMounted = false;
    };
  }, [githubUsername]);

  const handleMessageDeskScroll = () => {
    const section = document.getElementById("contact-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="root-viewport" className="min-h-screen pb-12 flex flex-col justify-between">
      {/* Dynamic Header */}
      <Header
        githubUsername={githubUsername}
        onUsernameChange={handleUsernameChange}
        isApiLoading={isApiLoading}
        rateLimitExceeded={rateLimitExceeded}
        isCustomSynced={isCustomSynced}
      />

      <main className="max-w-7xl mx-auto px-4 flex-1 w-full space-y-12">
        {/* API Rate Limit Outage Ribbon */}
        {rateLimitExceeded && (
          <div id="rate-limit-banner" className="w-full rounded-[2rem] p-5 bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 font-mono flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>GitHub API Shield Active:</strong> Rate Limit reached! Reverting to offline archives. To test real-time updates seamlessly, click the settings cog and enter another username.
              </span>
            </span>
            <button
              onClick={() => handleUsernameChange(DEFAULT_GITHUB_USERNAME)}
              className="px-4 py-2 rounded-xl text-[10px] uppercase font-mono bg-amber-500 text-slate-950 font-bold hover:scale-[102%] transition-transform active:scale-[98%] whitespace-nowrap cursor-pointer hover:bg-amber-450 shadow-lg"
            >
              Reset to Base Asadullah
            </button>
          </div>
        )}

        {/* Outer Stacking Grid */}
        <div id="primary-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANELS: Identity & Bio (3 Cols) */}
          <section id="hero-section" className="lg:col-span-4 lg:sticky lg:top-24 scroll-mt-24">
            <HeroCard
              profile={profile}
              onMessageClick={handleMessageDeskScroll}
            />
          </section>

          {/* RIGHT PANELS: Control Equalizers & Repositories Matrix (8 Cols) */}
          <div id="control-matrix-panel" className="lg:col-span-8 flex flex-col gap-10">
            {/* Skeuomorphic Controls Desk */}
            <DashboardStats
              selectedSkill={selectedSkill}
              onSkillSelect={setSelectedSkill}
              showForks={showForks}
              onToggleForks={() => setShowForks(!showForks)}
              sortByStars={sortByStars}
              onToggleSort={() => setSortByStars(!sortByStars)}
              ambientGlow={ambientGlow}
              onToggleGlow={() => setAmbientGlow(!ambientGlow)}
              compactCards={compactCards}
              onToggleCompact={() => setCompactCards(!compactCards)}
            />

            {/* Repositories Result Set Display */}
            {isApiLoading ? (
              <div id="api-loading-state" className="w-full rounded-[2.5rem] p-20 bg-[#151518] text-center border border-slate-800/50 shadow-xl flex flex-col items-center justify-center gap-4">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                <span className="font-mono text-xs text-slate-400 uppercase tracking-wider animate-pulse">
                  Attuning API Waves for @{githubUsername}...
                </span>
              </div>
            ) : (
              <RepoGrid
                repos={repos}
                selectedSkill={selectedSkill}
                showForks={showForks}
                sortByStars={sortByStars}
                ambientGlow={ambientGlow}
                compactCards={compactCards}
                onClearSkillFilter={() => setSelectedSkill(null)}
              />
            )}
          </div>

        </div>

        {/* FULL WIDTH PANEL: Contact Transmission Console */}
        <ContactForm />
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}
