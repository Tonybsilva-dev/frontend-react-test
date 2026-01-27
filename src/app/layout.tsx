import "./globals.css";

import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto } from "next/font/google";

import { ReactQueryProvider } from "../core/providers/react-query.provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Magazord GitHub Explorer",
    default: "Magazord GitHub Explorer",
  },
  description:
		"Magazord GitHub Explorer é uma interface para explorar perfis, repositórios e favoritos do GitHub com uma experiência focada em usabilidade.",
  authors: [
    {
      name: "Antonio Silva",
      url: "https://www.linkedin.com/in/tony-silva/",
    },
  ],
  creator: "Antonio Silva",
  publisher: "Antonio Silva | Magazord (teste técnico)",
  openGraph: {
    title: "Magazord GitHub Explorer",
    description:
			"Aplicação para explorar perfis, repositórios e favoritos do GitHub de forma simples e responsiva.",
    type: "website",
    siteName: "Magazord GitHub Explorer",
    images: [
      {
        url: "/assets/cover-og.png",
        width: 972,
        height: 522,
        alt: "Magazord | Teste Front-End",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magazord GitHub Explorer",
    description:
			"Explore perfis e repositórios do GitHub com uma interface pensada para usabilidade.",
    images: ["/assets/cover-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
	children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${roboto.variable} antialiased`}
      >
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
