// src/app/layout.tsx
import "~/styles/globals.css";
import { type Metadata } from "next";
import { Geist } from "next/font/google";
import { Navbar } from "~/components/navbar";
import { ClientProviders } from "~/components/client-providers";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "INQUISITOR // Sanctified Defense Against Machine Heresy",
  description:
    "Protect academic integrity with the sacred rites of prompt injection. The INQUISITOR guards the RIGHTEOUS.",
  icons: {
    icon: "/605625815-686ee7c3-3ffa-4d1a-8370-41aa23556ee5.png",
    apple: "/605625815-686ee7c3-3ffa-4d1a-8370-41aa23556ee5.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable}`} suppressHydrationWarning>
      <body>
        {/* All context wrappers are packaged neatly inside our client utility belt */}
        <ClientProviders>
          <Navbar />
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
