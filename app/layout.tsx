import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Sofia_Sans } from "next/font/google";
import "./globals.css";

const sofiaSans = Sofia_Sans({
  variable: "--font-sofia-sans",
  subsets: ["latin"],
  display: "swap",
});

// Landing page type: highway-signage lineage for a page drawn as a route map.
const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StockLoop | Don't digitize the store. Digitize the call.",
  description:
    "An AI voice agent that phones every store on a distributor's beat in its own language, confirms the usual order against live stock, and hands reps only the calls that need a human.",
};

const DIRECTION_CONTRACT = `<!--
THESIS: Don't digitize the store, digitize the call. Show the call doing the work: a store reorders by phone, the order lands checked against live stock.
OWN-WORLD: the distributor's order desk. Dockets and order slips, route lines and stop markers, a live call in the store's language.
STORY: hear one call build an order; where reorders leak; one call, four stations; what changes for distributors, stores and brands; every trade that ships by the carton; humans own judgment; put your first store on the loop.
FIRST VIEWPORT: headline beside a live reorder call: transcript on top, the order building underneath, each line checked against stock, a swap for the stockout, stock counts dropping as it is placed.
FORM: strict ink set (paper, ink, route cobalt, signal red for exceptions only); Barlow Condensed signage over Barlow text; docket sheets, route lines, StopGlyph markers, legend rows; one motion moment, the live call. Seed 44fc9b35.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sofiaSans.variable} ${barlow.variable} ${barlowCondensed.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        {children}
      </body>
    </html>
  );
}
