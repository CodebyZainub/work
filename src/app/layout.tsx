import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono, Instrument_Sans } from "next/font/google";
import { ChatWidget } from "@/components/ChatWidget";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/Motion";
import { profile } from "@/content/profile";
import { captureInstallPrompt } from "@/lib/install";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const heading = Bricolage_Grotesque({ variable: "--font-heading", subsets: ["latin"] });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"] });
const code = Geist_Mono({ variable: "--font-code", subsets: ["latin"] });

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.intro,
  appleWebApp: { capable: true, title: profile.name, statusBarStyle: "black" },
  openGraph: { title, description: profile.intro, type: "website" },
};

export const viewport: Viewport = { themeColor: "#10131a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${body.variable} ${code.variable} antialiased`}
    >
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: captureInstallPrompt }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-amber focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <footer className="mx-auto max-w-6xl px-5 pb-28 pt-10 text-sm text-muted sm:px-8">
            {profile.name}, {profile.role}
          </footer>
          <ChatWidget />
        </MotionProvider>
      </body>
    </html>
  );
}
