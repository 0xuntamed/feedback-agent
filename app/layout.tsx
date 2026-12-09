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
THESIS: Don't digitize the store, digitize the call. The reorder line, drawn as the distributor's own beat map.
OWN-WORLD: a salesman's beat plan. Transit-style loop route through stores on cool map paper, contour lines, neatline and grid references.
STORY: the beat leaks today; one call, four stations; hear one stop; what changes for distributors, stores and brands; every trade that ships by the carton; humans own judgment; put your beat on the loop.
FIRST VIEWPORT: headline beside a sample beat map; a call travels the loop from the depot, dwells on each store, and leaves its outcome.
FORM: strict ink set (paper, ink, route cobalt, signal red for exceptions only); Barlow Condensed signage over Barlow text; octilinear route lines, stop markers, legend rows; one motion moment, a call travelling the beat. Seed 44fc9b35, assigned direction 6. Raises: provenance tickets, one state carrier, change marks, meaningful grid, draw-on route.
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
