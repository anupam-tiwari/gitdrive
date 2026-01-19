import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GitDrive: Share Files Online with Secure Cloud Storage",
  description: "GitDrive is a secure cloud storage solution that allows you to share files online with your friends and family.",
  keywords: ["cloud storage", "file sharing", "secure storage", "online storage", "file sharing online"],
  authors: [{ name: "GitDrive", url: "https://gitdrive.com" }],
  robots: "index, follow",
  icons: {
    icon: "/git.png",
  },
  openGraph: {
    title: "GitDrive: Share Files Online with Secure Cloud Storage",
    description: "GitDrive is a secure cloud storage solution that allows you to share files online with your friends and family.",
    url: "https://gitdrive.com",
    siteName: "GitDrive",
    images: [
      { url: "/og-image.png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
