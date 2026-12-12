import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IT Knowledge Atlas",
    short_name: "IT Atlas",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8f3",
    theme_color: "#132339",
    icons: [{ src: "/reader.svg", type: "image/svg+xml", sizes: "any" }],
  };
}
