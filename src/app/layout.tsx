import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import "react-tooltip/dist/react-tooltip.css";
import { PHProvider } from "./providers";
import dynamic from "next/dynamic";
import { Roboto } from "next/font/google";
import { Poppins } from "next/font/google";
const PostHogPageView = dynamic(() => import("./PostHogPageView"), {
  ssr: false,
});

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});
const poppins = Poppins({
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title:
    process.env.NEXT_PUBLIC_WHITELABEL_NAME ||
    "Welbemo - il wellbeing, semplice",
  description:
    "Offriamo un innovativo strumento di monitoraggio ideale per aziende in ogni settore, progettato per ottimizzare il benessere dei dipendenti.",
  icons: [
    {
      rel: "icon",
      url: process.env.NEXT_PUBLIC_WHITELABEL_ICON_PATH || "/apple_icon.png",
    },
    {
      rel: "apple",
      url: process.env.NEXT_PUBLIC_WHITELABEL_ICON_PATH || "/apple_icon.png",
    },
  ],
  openGraph: {
    title:
      process.env.NEXT_PUBLIC_WHITELABEL_NAME ||
      "Welbemo - il wellbeing, semplice",
    description:
      "Offriamo un innovativo strumento di monitoraggio ideale per aziende in ogni settore, progettato per ottimizzare il benessere dei dipendenti.",
    url: process.env.NEXT_PUBLIC_SHARE_URL || "https://www.welbemo.com",
    type: "website",
    images: [
      {
        url:
          process.env.NEXT_PUBLIC_OG_IMAGE ||
          "https://www.welbemo.com/landing/meta_header.png",
        alt:
          process.env.NEXT_PUBLIC_WHITELABEL_NAME ||
          "Welbemo - il wellbeing, semplice",
      },
    ],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SHARE_URL || "https://www.welbemo.com",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${roboto.variable} ${poppins.variable}`}>
      <head>
        <meta name="msapplication-TileColor" content="#3abe85" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <PHProvider>
        <body className="h-full">
          <Toaster
            position="top-left"
            richColors
            closeButton
            visibleToasts={2}
          />
          <PostHogPageView />
          {children}
        </body>
      </PHProvider>
    </html>
  );
}
