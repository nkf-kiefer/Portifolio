import type { Metadata } from "next";
import { Bebas_Neue, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { CONTENT_ASSETS } from "@/lib/content-assets";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Natália Kiefer | Portfólio",
  description:
    "Desenvolvedora em formação — Python, Django, APIs, Power Platform e experiência em suporte técnico. Belo Horizonte, Brasil.",
  icons: {
    icon: [{ url: CONTENT_ASSETS.favicon, type: "image/png" }],
    apple: CONTENT_ASSETS.favicon,
  },
  openGraph: {
    title: "Natália Kiefer | Portfólio",
    description:
      "Backend, APIs e transição do helpdesk ao desenvolvimento de software.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="dark h-full">
      <body
        className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${bebasNeue.variable} h-full min-h-full flex flex-col font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
