import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emsoft.local"),
  title: "EM SOFT SOLUTIONS — Biznesiniz üçün texnoloji həllər",
  description:
    "EM SOFT SOLUTIONS — satış sistemləri, proqram təminatı, serverlər və biznes avadanlıqları üzrə texnoloji həllər.",
  openGraph: {
    title: "EM SOFT SOLUTIONS — Biznesiniz üçün texnoloji həllər",
    description:
      "EM SOFT SOLUTIONS — satış sistemləri, proqram təminatı, serverlər və biznes avadanlıqları üzrə texnoloji həllər.",
    images: [
      {
        url: "/emsoft-logo.png",
        width: 1024,
        height: 1024,
        alt: "EM SOFT SOLUTIONS loqosu",
      },
    ],
    locale: "az_AZ",
    type: "website",
  },
  icons: {
    icon: "/emsoft-logo.png",
    apple: "/emsoft-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="az"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
