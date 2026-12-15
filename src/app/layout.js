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
      { url: "/favicons/favicon-b-transparent-v3-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/icon-b-transparent-v3-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicons/icon-b-transparent-v3-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/favicons/apple-touch-icon-b-transparent-v3.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.webmanifest",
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
