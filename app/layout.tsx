import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./../styles/globals.css";
import "./../styles/site.css";
import NavBar from "@/components/navbar/NavBar";
import Footer from "@/components/footer/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ConsentManager from "@/components/site/ConsentManager";
import RevealScope from "@/components/motion/RevealScope";
import { SITE_NAME, SITE_URL } from "@/utils/site";

// Bricolage Grotesque sets the headings, Plus Jakarta Sans everything else.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});
const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" is the address of the page being shown, without its query string, so
  // every page names itself as the original and none has to repeat it.
  alternates: { canonical: "./" },
  // The home page's own; every other page sets its title and description.
  title: "David Banitongwa | Software Engineer, Power Platform",
  description:
    "Software engineer and Microsoft Power Platform developer in Kinshasa. I build business apps, web products and AI tools for teams in Africa and Europe.",
  keywords: [
    "portfolio",
    "david",
    "banitongwa",
    "developer",
    "developer portfolio",
  ],
  icons: "/assets/icon.png",
  verification: {
    google: "jkG2w3_QBheX-Gux8DE8N80vTRwrbTFFvaiFWG8xVh4",
    // Bing Webmaster Tools
    other: { "msvalidate.01": "2BFB76FBE029311BC23600887905E043" },
  },
  authors: {
    name: "David Banitongwa",
  },
  // Share cards take the title and description of the page being shared.
  openGraph: {
    type: "website",
    url: "./",
    siteName: SITE_NAME,
    // The share image comes from app/opengraph-image.tsx.
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior lets Next.js turn smooth scrolling off while it
    // jumps to the top of a new page; in-page anchors still glide.
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
        <div id="top">
          <NavBar />
          <main id="main">
            <RevealScope>{children}</RevealScope>
          </main>
          <Footer />
        </div>
        {/* Cookieless, so they need no consent. */}
        <Analytics />
        <SpeedInsights />
        {/* Clarity and the Tawk chat only start after the visitor accepts. */}
        <ConsentManager />
      </body>
    </html>
  );
}
