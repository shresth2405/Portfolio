import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TerminalProvider } from "@/context/TerminalContext.jsx";

const ethnocentric = localFont({
  src: [
    {
      path: "./fonts/Ethnocentric-Rg.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-ethnocentric",
  display: "swap",
});

const genesix = localFont({
  src: [
    {
      path: "./fonts/Megatrans-Regular.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-genesix",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata = {
  title: "Shresth Maheshwari — Batcomputer Terminal Portfolio",
  description: "Cinematic Batcomputer terminal portfolio of Shresth Maheshwari.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${ethnocentric.variable} ${genesix.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#050608] text-zinc-100 antialiased selection:bg-[#D4AF37]/30 selection:text-zinc-50 overflow-x-hidden">
        <TerminalProvider>{children}</TerminalProvider>
      </body>
    </html>
  );
}
