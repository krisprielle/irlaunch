import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cove — Where startups build community",
  description: "The all-in-one event platform for founders who know that in-person is everything.",
  openGraph: {
    title: "Cove — Where startups build community",
    description: "The all-in-one event platform for founders who know that in-person is everything.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col antialiased" style={{ backgroundColor: '#F9F5F0', color: '#2C2C2C' }}>
        {children}
      </body>
    </html>
  );
}
