import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kilo Dashboard",
    template: "%s | Kilo Dashboard",
  },
  description: "Developer-tool dashboard for exploring Kilo models with a focus on free models, comparison workflows, favorites, and model intelligence signals.",
  keywords: ["Kilo", "AI models", "LLM", "free models", "model comparison", "AI dashboard"],
  authors: [{ name: "Kilo Dashboard" }],
  creator: "Kilo Dashboard",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Kilo Dashboard",
    description: "Developer-tool dashboard for exploring Kilo models with a focus on free models and model intelligence.",
    siteName: "Kilo Dashboard",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kilo Dashboard",
    description: "Developer-tool dashboard for exploring Kilo models with a focus on free models and model intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-app text-ink antialiased">{children}</body>
    </html>
  );
}
