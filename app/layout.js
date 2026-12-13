import localFont from "next/font/local";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";
import Providers from "@/components/Providers";
import CartDrawer from "@/components/CartDrawer";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "./fonts/inter-variable.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#19332E",
};

export const metadata = {
  metadataBase: new URL("https://www.itulahng.com"),
  title: {
    default: "Itulah Nigeria Limited | Diversified Nigerian Enterprise Since 1989",
    template: "%s | Itulah Nigeria Limited",
  },
  description:
    "Established in 1989, Itulah Nigeria Limited is a diversified Nigerian enterprise committed to quality across beverages & spirits, flavours & fragrances, and active nutrition.",
  keywords: [
    "Itulah Nigeria Limited",
    "Mikraid Beverages",
    "Wild Octopus Hibiscus Liqueur",
    "Country Pride Gin",
    "Country Pride Whiskey",
    "Fragrance Distribution Nigeria",
    "PULS Nutrition Nigeria",
    "Nigerian Diversified Enterprise",
  ],
  authors: [{ name: "Itulah Nigeria Limited" }],
  creator: "Itulah Nigeria Limited",
  publisher: "Itulah Nigeria Limited",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://www.itulahng.com",
    title: "Itulah Nigeria Limited | Building a Legacy. Creating Lasting Value.",
    description:
      "A diversified Nigerian enterprise established in 1989, delivering premium beverages, fine fragrances & flavours, and active nutrition across Nigeria.",
    siteName: "Itulah Nigeria Limited",
    images: [
      {
        url: "/img/beverages/catalogue_cover.png",
        width: 1200,
        height: 675,
        alt: "Itulah Nigeria Limited — Corporate & Brand Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Itulah Nigeria Limited | Diversified Nigerian Enterprise Since 1989",
    description:
      "A diversified Nigerian enterprise committed to quality, innovation and enduring business relationships.",
    images: ["/img/beverages/catalogue_cover.png"],
  },
  alternates: {
    canonical: "https://www.itulahng.com",
  },
  icons: {
    icon: [
      { url: "/img/logo.png" },
      { url: "/favicon.png" },
    ],
    apple: "/img/logo.png",
    shortcut: "/img/logo.png",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.itulahng.com/#organization",
        name: "Itulah Nigeria Limited",
        url: "https://www.itulahng.com",
        logo: "https://www.itulahng.com/img/logo.png",
        foundingDate: "1989-01-01",
        description:
          "Diversified Nigerian enterprise established on 1st January, 1989, operating across beverages & spirits, flavours & fragrances, and sports nutrition distribution.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Plot 4, Block 11, Prince Adesoji Ajose Street, Ogudu Phase 2",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+234-807-963-5408",
          email: "Info@itulahng.com",
          contactType: "customer service",
          areaServed: "NG",
          availableLanguage: "English",
        },
        sameAs: [
          "https://instagram.com/mikraidng",
          "https://instagram.com/wildoctopus_mikraid",
          "https://instagram.com/countrypride_mikraid",
          "https://instagram.com/Pulsnutrition_nigeria",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.itulahng.com/#website",
        url: "https://www.itulahng.com",
        name: "Itulah Nigeria Limited",
        publisher: {
          "@id": "https://www.itulahng.com/#organization",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Providers>
          <LayoutWrapper>{children}</LayoutWrapper>
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
