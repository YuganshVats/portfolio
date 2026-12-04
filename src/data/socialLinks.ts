import { siteConfig } from "@/config/siteConfig";

export type SocialLink = {
  id: "instagram" | "linkedin" | "github";
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: siteConfig.instagram.url,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: siteConfig.linkedin.url,
  },
  {
    id: "github",
    label: "GitHub",
    href: siteConfig.github.url,
  },
];
