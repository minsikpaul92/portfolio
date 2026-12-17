import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AccentProvider } from "@/components/AccentProvider";
import { PageTransitionProvider } from "@/components/PageTransitionProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Minsik Kim | AI & Full-Stack Software Engineer",
  description:
    "Visual portfolio of Minsik Kim: AI and full-stack software engineer in Toronto building retrieval-grounded agents, production web apps, and interactive systems.",
};

const FOUC_SCRIPT = `try{var m=document.querySelector('meta[name="color-scheme"]');if(m){m.content=localStorage.getItem("color-scheme")||"light";}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-accent="default"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script dangerouslySetInnerHTML={{ __html: FOUC_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-accent-soft selection:text-accent">
        <AccentProvider>
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </AccentProvider>
      </body>
    </html>
  );
}
