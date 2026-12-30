import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Hamza Journal",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf7",
    theme_color: "#115e59",
    icons: [
      { src: "/Icon.png", sizes: "64x64", type: "image/png" },
      { src: "/darkIcon.png", sizes: "48x48", type: "image/png" },
    ],
  };
}
