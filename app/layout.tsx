import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nana & Jesse's Amusement Park",
  description: "An interactive amusement park experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="text-2xl font-bold text-glow text-white hover:scale-110 transition-transform interactive">
                🎢 Park Entrance
              </Link>
              <div className="flex space-x-6">
                <Link href="/nana" className="nav-link text-white font-semibold hover:text-aero-green transition-colors px-3 py-2 rounded-lg hover:bg-white/10 interactive">
                  Nana
                </Link>
                <Link href="/jesse" className="nav-link text-white font-semibold hover:text-aero-green transition-colors px-3 py-2 rounded-lg hover:bg-white/10 interactive">
                  Jesse
                </Link>
                <Link href="/duo" className="nav-link text-white font-semibold hover:text-aero-green transition-colors px-3 py-2 rounded-lg hover:bg-white/10 interactive">
                  Duo
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="pt-16 relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}

