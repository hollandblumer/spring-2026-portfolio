export const dynamic = "force-static";

export default function manifest() {
  return {
    name: "Holland Blumer",
    short_name: "Holland Blumer",
    start_url: "/",
    display: "standalone",
    background_color: "#0e0e0e",
    theme_color: "#0e0e0e",
    icons: [
      {
        src: "/favicons/black-b-v4-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicons/black-b-v4-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
