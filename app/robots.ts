import type { MetadataRoute } from "next";
import { URL_SITUS } from "@/lib/situs";

export const dynamic = "force-static";

// Semua crawler boleh, termasuk bot AI, supaya Jurnal Hela bisa dikutip di jawaban mereka.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"], allow: "/" },
    ],
    sitemap: `${URL_SITUS}/sitemap.xml`,
  };
}
