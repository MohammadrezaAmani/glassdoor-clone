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
  title: "Glassdoor | Job Search & Career Community",
  description:
    "Find jobs, company reviews, salaries, and interview questions from employees working at your dream companies. Get the inside scoop on jobs, salaries, top office locations, and CEO insights.",
  keywords: [
    "jobs",
    "career",
    "salary",
    "company reviews",
    "job search",
    "employment",
    "workplace",
    "glassdoor",
  ],
  authors: [{ name: "Glassdoor Clone" }],
  creator: "Glassdoor Clone Team",
  publisher: "Glassdoor Clone",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://glassdoor-clone.vercel.app",
    title: "Glassdoor | Job Search & Career Community",
    description:
      "Find jobs, company reviews, salaries, and interview questions from employees working at your dream companies.",
    siteName: "Glassdoor Clone",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Glassdoor - Job Search & Career Community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glassdoor | Job Search & Career Community",
    description:
      "Find jobs, company reviews, salaries, and interview questions from employees working at your dream companies.",
    images: ["/og-image.png"],
  },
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
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#0caa41",
      },
    ],
  },
  manifest: "/site.webmanifest",
  themeColor: "#0caa41",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0caa41" />
        <meta name="msapplication-TileColor" content="#0caa41" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
