import { MetadataRoute } from "next";
import { ZONES } from "@/lib/zones";
import { POSTS } from "@/lib/posts";
import { STUDIOS } from "@/lib/studios";

const SITE_URL = "https://laserstella.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const zonePages: MetadataRoute.Sitemap = ZONES.map((zone) => ({
    url: `${SITE_URL}/uslugi/${zone.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const otzyvyPage: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/otzyvy`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const studiiHub: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/studii`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const studioPages: MetadataRoute.Sitemap = STUDIOS.map((studio) => ({
    url: `${SITE_URL}/studii/${studio.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const quizPages: MetadataRoute.Sitemap = ["quiz", "quiz-ton", "quiz-kg"].map(
    (slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/uslugi`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...zonePages,
    {
      url: `${SITE_URL}/otbelivanie`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/omolozhenie`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/uslugi/vsyo-telo`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/uslugi/kompleksy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/dushanbe`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/hudzhand`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogPages,
    ...otzyvyPage,
    ...studiiHub,
    ...studioPages,
    ...quizPages,
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/oferta`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
