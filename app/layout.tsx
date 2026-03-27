import { Space_Grotesk } from "next/font/google";
import { headers } from "next/headers";
import { defaultLocale } from "@/lib/i18n-config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const locale = headersList.get("x-next-locale") ?? defaultLocale;

  return (
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-ink bg-surface">
        {children}
      </body>
    </html>
  );
}
