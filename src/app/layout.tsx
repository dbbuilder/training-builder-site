import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Training Builder | AI-Powered Course Creation",
  description: "Create comprehensive training courses with AI. Generate book chapters, exercises, quizzes, instructor materials, and PowerPoint presentations from a single outline.",
  keywords: ["AI training", "course creation", "curriculum generator", "educational content", "LLM", "Claude", "GPT-4"],
  openGraph: {
    title: "Training Builder | AI-Powered Course Creation",
    description: "Transform your expertise into complete training courses with AI. Iterative refinement, style-driven generation, and professional outputs.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Training Builder | AI-Powered Course Creation",
    description: "Transform your expertise into complete training courses with AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
