import type { MetadataRoute } from "next";
import { DOMAIN_NAME } from "@/constants";

// AI search and answer crawlers, allowed by name so the intent is explicit
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

const robots = (): MetadataRoute.Robots => ({
  rules: [
    {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    {
      userAgent: AI_CRAWLERS,
      allow: "/",
      disallow: ["/api/"],
    },
  ],
  sitemap: `https://${DOMAIN_NAME}/sitemap.xml`,
});

export default robots;
