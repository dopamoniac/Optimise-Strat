import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: {
    default: "OPTIMISE Strategy — Architectures Juridiques & Fiscales Sur Mesure",
    template: "%s | OPTIMISE Strategy",
  },
  description:
    "OPTIMISE Strategy conçoit des architectures juridiques, fiscales et stratégiques sur mesure pour optimiser légalement votre fiscalité, sécuriser votre activité et accompagner votre croissance en France comme à l'international.",
  keywords: [
    "optimisation fiscale légale",
    "création société internationale",
    "holding Luxembourg",
    "structuration entreprise",
    "accompagnement entrepreneur",
    "fiscalité entrepreneur",
    "cabinet de conseil fiscal international",
    "stratégie patrimoniale entrepreneur",
    "SAS SASU SARL création",
    "déploiement international entreprise",
  ],
  authors: [{ name: "OPTIMISE Strategy" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "OPTIMISE Strategy — Architectures Juridiques & Fiscales Sur Mesure",
    description:
      "Cabinet de conseil stratégique spécialisé en optimisation fiscale légale, structuration d'entreprises et déploiement international.",
    siteName: "OPTIMISE Strategy",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "OPTIMISE Strategy",
    description:
      "Architectures juridiques, fiscales et stratégiques sur mesure pour entrepreneurs ambitieux.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "OPTIMISE Strategy",
    description:
      "Cabinet de conseil stratégique spécialisé en optimisation fiscale légale, structuration d'entreprises et déploiement international.",
    url: "https://optimise-strategy.com",
    areaServed: ["FR", "LU", "AE", "GB", "US", "HK", "SG", "EE", "CY", "BG", "RO", "PL"],
    serviceType: [
      "Optimisation fiscale légale",
      "Création de sociétés",
      "Structuration de groupe",
      "Déploiement international",
      "Ouverture de comptes bancaires",
    ],
  };

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-ivory text-deep-black font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
