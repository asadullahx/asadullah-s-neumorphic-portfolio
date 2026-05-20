/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GitHubProfile, GitHubRepo, Skill } from "../types";

export const DEFAULT_GITHUB_USERNAME = "asadullah";

export const fallbackProfile: GitHubProfile = {
  login: "asadullah",
  id: 1234567,
  avatar_url: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=260", // High quality avatar
  name: "Asadullah",
  company: "Freelance / Open Source Developer",
  blog: "https://asadullah.dev",
  location: "Islamabad, Pakistan",
  bio: "Full Stack Engineer specializing in interactive, responsive web applications, skeuomorphic/neumorphic UI designs, React/Vite, and robust backend microservices.",
  public_repos: 18,
  followers: 124,
  following: 89,
  created_at: "2020-04-12T10:00:00Z"
};

export const fallbackRepos: GitHubRepo[] = [
  {
    id: 101,
    name: "neumorphic-react-ui-kit",
    full_name: "asadullah/neumorphic-react-ui-kit",
    html_url: "https://github.com",
    description: "A comprehensive, gorgeous skeuomorphic UI package for React 19, styled completely with Tailwind CSS. Includes custom buttons, sliders, input indicators, and nested containers.",
    fork: false,
    stargazers_count: 87,
    forks_count: 14,
    language: "TypeScript",
    updated_at: "2026-05-18T14:30:00Z",
    homepage: "https://asadullah.dev/ui-kit",
    topics: ["react", "neumorphism", "tailwind-css", "design-system", "typescript"]
  },
  {
    id: 102,
    name: "ai-intelligent-scheduler",
    full_name: "asadullah/ai-intelligent-scheduler",
    html_url: "https://github.com",
    description: "AI-driven personal organizer that optimizes daily tasks and meeting agendas using Gemini API. Fully responsive dashboard with real-time calendars.",
    fork: false,
    stargazers_count: 54,
    forks_count: 11,
    language: "TypeScript",
    updated_at: "2026-05-15T09:12:00Z",
    homepage: "https://scheduler.asadullah.dev",
    topics: ["gemini-api", "ai-agent", "scheduler", "react", "full-stack"]
  },
  {
    id: 103,
    name: "custom-express-websockets-boilerplate",
    full_name: "asadullah/custom-express-websockets-boilerplate",
    html_url: "https://github.com",
    description: "A ultra-high performance custom boilerplate combining Express, Vite HMR integration, and secure, scaleable WebSockets for full-stack interactive applications.",
    fork: false,
    stargazers_count: 42,
    forks_count: 8,
    language: "JavaScript",
    updated_at: "2026-05-10T18:40:00Z",
    homepage: null,
    topics: ["express-js", "websockets", "vite", "boilerplate", "backend"]
  },
  {
    id: 104,
    name: "dev-dashboard-metrics",
    full_name: "asadullah/dev-dashboard-metrics",
    html_url: "https://github.com",
    description: "Analytical desktop control panel that measures software workspace status, commit velocities, and server metrics in real-time using SVG visualizations.",
    fork: false,
    stargazers_count: 36,
    forks_count: 5,
    language: "CSS",
    updated_at: "2026-04-28T11:22:00Z",
    homepage: null,
    topics: ["dashboard", "metrics", "d3-js", "data-visualization"]
  },
  {
    id: 105,
    name: "clean-portfolio-v2",
    full_name: "asadullah/clean-portfolio-v2",
    html_url: "https://github.com",
    description: "This portfolio layout displaying interactive equalizer modules, neumorphic widgets, and responsive github automation sync pipelines.",
    fork: false,
    stargazers_count: 29,
    forks_count: 2,
    language: "TypeScript",
    updated_at: "2026-05-20T12:00:00Z",
    homepage: "https://asadullah.dev",
    topics: ["portfolio", "neumorphism", "react", "tailwind", "github-api"]
  },
  {
    id: 106,
    name: "docker-microservices-monitor",
    full_name: "asadullah/docker-microservices-monitor",
    html_url: "https://github.com",
    description: "A microservices orchestration and live logging dashboard that displays health check responses across multiple containers smoothly.",
    fork: true,
    stargazers_count: 14,
    forks_count: 21,
    language: "TypeScript",
    updated_at: "2026-03-14T08:05:00Z",
    homepage: null,
    topics: ["docker", "microservices", "monitor", "devops"]
  }
];

export const defaultSkills: Skill[] = [
  { id: "s1", name: "React / TS", level: 88, category: "Frontend", iconName: "Code2" },
  { id: "s2", name: "Node.js / Express", level: 82, category: "Backend", iconName: "Server" },
  { id: "s3", name: "UI & Neumorphism", level: 94, category: "Design", iconName: "Palette" },
  { id: "s4", name: "Tailwind CSS", level: 90, category: "Frontend", iconName: "Wind" },
  { id: "s5", name: "Docker & CI/CD", level: 68, category: "DevOps", iconName: "Layers" },
  { id: "s6", name: "Python / AI API", level: 78, category: "Backend", iconName: "Cpu" }
];
