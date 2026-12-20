import type { Metadata } from "next";
import { SmoothScroll } from "./smooth-scroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chainy | Learn Web3, Blockchain, and AI Through Play",
  description: "Chainy turns book lessons into illustrated challenges about Web3, blockchain, and AI. Play offline on Android and get instant quiz feedback. For ages 12–17.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
