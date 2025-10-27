import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { BackgroundAnimation } from '@/components/background-animation';

export const metadata: Metadata = {
  title: "Naveen's Folio | AI Engineer",
  description:
    'Professional portfolio of Naveen, an AI Engineer specializing in Agentic AI, LangChain, RAG, and custom model training.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Poppins:wght@400;600;700&family=Source+Code+Pro:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased relative">
        <BackgroundAnimation />
        <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
        <Toaster />
      </body>
    </html>
  );
}
