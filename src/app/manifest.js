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
        src: "/favicons/icon-b-transparent-v3-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicons/icon-b-transparent-v3-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
