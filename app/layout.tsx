import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoHeal — Meridian CRM",
  description: "AI-powered software maintenance dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full flex bg-slate-100 overflow-hidden">
        <Sidebar />
        {/* Top bar + scrollable content */}
        <div className="flex flex-col flex-1 ml-[220px] h-full overflow-hidden">
          {/* Top bar */}
          <header className="flex-shrink-0 h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-40">
            <div>
              <div className="text-sm font-semibold text-slate-800">AI Maintenance Dashboard</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Agents running · Last sweep 2 min ago
              </div>
              <button className="text-xs font-medium border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 px-3 py-1.5 rounded-lg transition-colors">
                Configure Scenarios
              </button>
              <button className="text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg transition-colors">
                ▶ Run Now
              </button>
            </div>
          </header>
          {/* Scrollable content */}
          <main id="main-scroll" className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
