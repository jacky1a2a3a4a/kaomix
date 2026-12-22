// Next.js
import type { MetadataRoute } from "next";

// Utils & Configs
import { SITE_URL } from "@/i18n/config";

// 產生 robots.txt，並指向 Sitemap
const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: "*",
    allow: "/",
  },
  sitemap: `${SITE_URL}/sitemap.xml`,
  host: SITE_URL,
});

export default robots;
