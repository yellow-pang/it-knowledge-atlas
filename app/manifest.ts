import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IT Knowledge Atlas",
    short_name: "IT Atlas",
    start_url: "/",
    display: "standalone",
    background_color: "#0c1828",
    theme_color: "#0c1828",
    icons: [{ src: "/reader.svg", type: "image/svg+xml", sizes: "any" }],
  };
}
