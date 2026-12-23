import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const disallowedPaths = ["/api/", "/_next/static/media/"];

  return {
    rules: [
      // Traditional Search Engines
      {
        userAgent: ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "Slurp", "Yandex", "Baiduspider"],
        allow: "/",
        disallow: disallowedPaths,
      },
      // AI Search & User-Triggered Retrieval Agents
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "Claude-SearchBot",
          "Claude-User",
        ],
        allow: "/",
        disallow: disallowedPaths,
      },
      // AI Model Training Crawlers (owner-controlled; currently allowed on public pages, blocked from /api/)
      {
        userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "Meta-ExternalAgent"],
        allow: "/",
        disallow: disallowedPaths,
      },
      // Default fallback for all other bots
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: "https://a2academy.online/sitemap.xml",
    host: "https://a2academy.online",
  };
}
