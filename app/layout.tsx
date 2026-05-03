import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Listing SEO Analyzer – Optimize Your Etsy Rankings",
  description: "Analyze your Etsy listings and get keyword suggestions to improve search ranking. Built for Etsy sellers and handmade business owners."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fa7edcc1-4801-4f53-82ba-dd47455d80db"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
