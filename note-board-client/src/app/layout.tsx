import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import NavBar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { AuthGuard } from "@/components/AuthGuard";


const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: "Note Board App",
    template: "%s | Note Board App"
  },
  description: "Manage your notes with ease",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html
      lang="en"
      className={`${inter.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <AuthGuard>
            <NavBar />
            {children}
          </AuthGuard>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
