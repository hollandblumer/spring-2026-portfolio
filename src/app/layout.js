import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Holland Blumer",
  description: "Holland Blumer portfolio",
  icons: {
    icon: [
      { url: "/favicons/black-b-v4-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicons/black-b-v4-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/black-b-v4-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicons/black-b-v4-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicons/black-b-v4-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/favicons/black-b-v4-apple-120.png", sizes: "120x120", type: "image/png" },
      { url: "/favicons/black-b-v4-apple-152.png", sizes: "152x152", type: "image/png" },
      { url: "/favicons/black-b-v4-apple-167.png", sizes: "167x167", type: "image/png" },
      { url: "/favicons/black-b-v4-apple-180.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: [{ url: "/favicons/black-b-v4-32.png", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "msapplication-TileColor": "#ffffff",
    "msapplication-TileImage": "/favicons/black-b-v4-mstile-150.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
