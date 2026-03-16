import type { Metadata } from "next";
import Link from "next/link";
import { AppProvider } from "@/components/providers/app-provider";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Harbourline Toronto Reports Demo",
  description: "Toronto-focused neighbourhood intelligence and comparison tool for real estate professionals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <div className="app-shell min-h-screen">
            <header className="no-print border-b border-white/70 bg-white/70 backdrop-blur-xl">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                <Link href="/" className="flex items-center gap-3">
                  <div className="rounded-2xl bg-ink px-3 py-2 text-sm font-semibold text-white">BS</div>
                  <div>
                    <div className="text-sm font-semibold text-ink">Benny Showings Demo</div>
                    <div className="text-xs text-slate-500">Toronto report builder</div>
                  </div>
                </Link>
                <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
                  <Link href="/dashboard">Demo Dashboard</Link>
                  <Link href="/compare?ids=waterfront-quay,annex-bloor,leslieville-queen">Comparison</Link>
                  <Link href="/my-properties">My Properties</Link>
                  <Link href="/settings">Branding</Link>
                </nav>
              </div>
            </header>
            {children}
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
