/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ProjectBullet {
  text: string;
}

export interface Project {
  id: string;
  title: string;
  period: string;
  shortDescription: string;
  bullets: string[];
  tech: string[];
  category: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'AI & ML' | 'Tools & Platforms' | 'Automation & Dev' | 'Soft Skills';
  level: number; // 0-100 for visual bars
  typeCode: string; // Dynamic code snippet representation
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  keyTopics: string[];
}
