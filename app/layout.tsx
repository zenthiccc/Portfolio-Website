import type { Metadata } from "next";
import { JetBrains_Mono, VT323 } from "next/font/google";
import { InlineScript } from "@/components/InlineScript";
import { accents, accentStorageKey } from "@/lib/accents";
import { profile } from "@/lib/data";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
});

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://example.com");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — Software Engineer`,
  description: profile.tagline,
  openGraph: {
    title: `${profile.name} — Software Engineer`,
    description: profile.tagline,
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Engineer`,
    description: profile.tagline,
  },
};

const accentScript = `try{var a=localStorage.getItem(${JSON.stringify(accentStorageKey)});if(${JSON.stringify(accents)}.includes(a))document.documentElement.dataset.accent=a}catch(_){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jetbrainsMono.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <InlineScript html={accentScript} />
        {children}
      </body>
    </html>
  );
}
