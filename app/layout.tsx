import type { Metadata } from "next";
import { SmoothScroll } from "./smooth-scroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chainy | Explore Web3, Blockchain, and AI",
  description: "Try Chainy's offline Android adventure, share your Web3 playtest feedback, or help review assessment questions for young learners.",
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
