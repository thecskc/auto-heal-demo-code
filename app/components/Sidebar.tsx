"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Overview", href: "#overview", section: "overview" },
  { label: "Scenarios", href: "#scenarios", section: "scenarios", badge: 2 },
  { label: "PR Analysis", href: "#pr-analysis", section: "pr-analysis", badge: 2 },
  { label: "Alerts", href: "#alerts", section: "alerts", badge: 3 },
];

export default function Sidebar() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const main = document.getElementById("main-scroll");
    if (!main) return;
    const handler = () => {
      const sections = ["overview", "scenarios", "pr-analysis", "alerts"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && main.scrollTop >= el.offsetTop - 100) {
          setActive(id);
          break;
        }
      }
    };
    main.addEventListener("scroll", handler, { passive: true });
    return () => main.removeEventListener("scroll", handler);
  }, []);

  const handleClick = (section: string, href: string) => {
    setActive(section);
    const el = document.getElementById(href.replace("#", ""));
    const main = document.getElementById("main-scroll");
    if (el && main) {
      main.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
    }
  };

  return (
    <aside className="w-[220px] min-w-[220px] bg-[#1a1740] flex flex-col h-screen fixed left-0 top-0 z-50">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-white/10">
        <div className="text-lg font-bold text-indigo-100 tracking-tight">
          Auto<span className="text-indigo-400">Heal</span>
        </div>
        <div className="mt-2 inline-flex items-center gap-1.5 bg-indigo-500/20 text-indigo-300 text-[11px] font-medium px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Meridian CRM
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-indigo-300/40 px-2 pb-1">
          Dashboard
        </p>
        {navItems.map((item) => {
          const isActive = active === item.section;
          return (
            <button
              key={item.section}
              onClick={() => handleClick(item.section, item.href)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors text-left ${
                isActive
                  ? "bg-indigo-500/25 text-indigo-100"
                  : "text-indigo-200/70 hover:bg-white/5 hover:text-indigo-100"
              }`}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="text-[10px] font-bold bg-red-500/25 text-red-300 px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white">
          SC
        </div>
        <div>
          <div className="text-xs font-semibold text-indigo-100">Sarah Chen</div>
          <div className="text-[11px] text-indigo-300/60">Engineering Lead</div>
        </div>
      </div>
    </aside>
  );
}
