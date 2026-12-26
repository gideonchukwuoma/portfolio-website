import type { MetadataRoute } from "next";
import { siteTitle } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteTitle,
    short_name: "Gideon C.",
    description: "Senior Flutter engineer shipping production Android and iOS apps.",
    start_url: "/",
    display: "browser",
    background_color: "#F4F5F7",
    theme_color: "#F4F5F7",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
