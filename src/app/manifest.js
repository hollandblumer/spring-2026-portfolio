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
        src: "/favicons/icon-b-mobile-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicons/icon-b-mobile-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
