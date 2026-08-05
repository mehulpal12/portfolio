import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "ENGINEER-M | Mehul Pal - Full Stack Web Developer",
  description: " Full Stack Web Developer and AI Enthusiast. Specializing in building high-scale, production-grade web applications with cutting-edge technologies.",
  keywords: ["Software Engineer", "Frontend Craftsmanship", "Next.js", "React Three Fiber", "TypeScript", "System Design"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body suppressHydrationWarning
        className={`${spaceGrotesk.variable} ${inter.variable} font-sans bg-[#050505] text-zinc-100 antialiased selection:bg-[#FF6B6B]/30 selection:text-[#FF6B6B] overflow-x-hidden`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
