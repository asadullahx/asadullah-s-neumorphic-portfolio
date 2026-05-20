/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GitHubProfile {
  login: string;
  id: number;
  avatar_url: string;
  name: string;
  company: string | null;
  blog: string | null;
  location: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  homepage: string | null;
  topics: string[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0 to 100
  category: "Frontend" | "Backend" | "DevOps" | "Design" | "Other";
  iconName: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
