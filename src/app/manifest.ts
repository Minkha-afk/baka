import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Minhazul Islam Choudhury — DevOps & Full-Stack Engineer",
    short_name: "Minhazul",
    start_url: "/",
    display: "standalone",
    background_color: "#d8dbe2",
    theme_color: "#d8dbe2",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
