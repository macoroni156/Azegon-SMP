import { z } from "zod";

export const SiteConfigSchema = z.object({
  siteName: z.string().min(1).max(80),
  tagline: z.string().min(1).max(140),
  discordUrl: z.string().url(),
  server: z.object({
    host: z.string().min(3).max(64),
    port: z.number().int().min(1).max(65535),
  }),
  hero: z.object({
    title: z.string().min(1).max(120),
    subtitle: z.string().min(1).max(220),
    primaryCtaText: z.string().min(1).max(40),
    secondaryCtaText: z.string().min(1).max(40),
    heroImage: z.string().min(1).max(300).optional(),
  }),
  aboutText: z.string().min(1).max(2000),
  features: z
    .array(
      z.object({
        title: z.string().min(1).max(60),
        description: z.string().min(1).max(260),
      }),
    )
    .min(1)
    .max(8),
  faq: z
    .array(
      z.object({
        q: z.string().min(1).max(120),
        a: z.string().min(1).max(600),
      }),
    )
    .min(1)
    .max(10),
  footerText: z.string().min(1).max(200),
  colors: z.object({
    primary: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
    secondary: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
    accent: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
    backgroundTint: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
  }),
  images: z.object({
    hero: z.string().min(1).max(300).optional(),
  }),
});

export type SiteConfig = z.infer<typeof SiteConfigSchema>;

export const defaultSiteConfig: SiteConfig = {
  siteName: "Azegon SMP",
  tagline: "Modern Minecraft survival. Community events. Good vibes only.",
  discordUrl: "https://discord.gg/z2Cc5pQb6b",
  server: { host: "138.201.142.118", port: 25692 },
  hero: {
    title: "Welcome to Azegon SMP",
    subtitle: "Minecraft Java 1.21+ survival with community-driven events.",
    primaryCtaText: "Join Server",
    secondaryCtaText: "Join Discord",
    heroImage: "/hero-default.svg",
  },
  aboutText:
    "Azegon SMP is a 1.21+ Minecraft Java server built for players who love building, exploring, and grinding together. Expect friendly community management, recurring events, and a server that stays stable when you’re online.",
  features: [
    {
      title: "Community Events",
      description:
        "Monthly build contests, seasonal quests, and special drops for active members.",
    },
    {
      title: "1.21+ Survival",
      description:
        "Vanilla-style survival with quality-of-life tweaks and a focus on gameplay.",
    },
    {
      title: "Performance First",
      description: "Optimized for smooth gameplay so you can enjoy every session.",
    },
  ],
  faq: [
    { q: "What version is the server?", a: "Minecraft Java 1.21+." },
    {
      q: "How do I join?",
      a: "Use `138.201.142.118:25692` in your Minecraft multiplayer server list, or click “Join Server”.",
    },
    {
      q: "Is there a Discord?",
      a: "Yes. Join the community on Discord using the button in the header or hero section.",
    },
  ],
  footerText: "© 2026 Azegon SMP. All rights reserved.",
  colors: {
    primary: "#22c55e",
    secondary: "#7c3aed",
    accent: "#38bdf8",
    backgroundTint: "#07121a",
  },
  images: {
    hero: "/hero-default.svg",
  },
};

