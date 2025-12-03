import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

// Updated metadata for COLOC'ETU
export const metadata: Metadata = {
  title: "COLOC'ETU - Trouvez votre colocataire idéal",
  description:
    "COLOC'ETU révolutionne la recherche de colocation pour les étudiants au Bénin. Trouvez rapidement des colocataires compatibles, économisez sur les frais, et profitez d'une expérience simple et sécurisée.",
  generator: "coloc.app",
  icons: {
    icon: [
      {
        url: "/images/colocetu.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
