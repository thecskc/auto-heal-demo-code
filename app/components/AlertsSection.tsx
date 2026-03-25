"use client";

import { useState } from "react";
import { alertGroups, type Severity } from "../data/mock";

const severityBar: Record<Severity, string> = {
  high: "bg-red-500",
  medium: "bg-amber-400",
  low: "bg-blue-400",
};

const severityBadge: Record<Severity, string> = {
  high: "bg-red-100 text-red-800",
  medium: "bg-amber-100 text-amber-800",
  low: "bg-blue-100 text-blue-800",
};

const severityDot: Record<Severity, string> = {
  high: "bg-red-500",
  medium: "bg-amber-400",
  low: "bg-blue-400",
};

const sourceBadge: Record<string, string> = {
  Datadog: "bg-amber-50 text-amber-800 border-amber-200",
  Sentry: "bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200",
  PagerDuty: "bg-green-50 text-green-800 border-green-200",
};

export default function AlertsSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="alerts">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-bold text-slate-900">Production Alerts</h2>
          <span className="text-[11px] font-semibold bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full">
            3 groups · 16 alerts
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Sources:</span>
          {["Datadog", "Sentry"].map((s) => (
            <span
              key={s}
              className={`text-[10px] font-bold border px-2 py-0.5 rounded ${sourceBadge[s] ?? "bg-slate-100 text-slate-600 border-slate-200"}`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {alertGroups.map((ag) => {
          const isOpen = expanded === ag.id;
          return (
            <div
              key={ag.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Header */}
              <button
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors text-left"
                onClick={() => setExpanded(isOpen ? null : ag.id)}
              >
                <div className="flex items-center gap-4">
                  {/* Severity bar */}
                  <div className={`w-1 h-10 rounded-full flex-shrink-0 ${severityBar[ag.severity]}`} />
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${severityBadge[ag.severity]}`}
                      >
                        {ag.severity}
                      </span>
                      <span className="text-sm font-semibold text-slate-800">{ag.name}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-400 flex-wrap">
                      <span>First seen {ag.firstSeen}</span>
                      <span>·</span>
                      <span>Affected: {ag.affected}</span>
                      <span>·</span>
                      {ag.sources.map((s) => (
                        <span
                          key={s}
                          className={`text-[10px] font-bold border px-1.5 py-0.5 rounded ${sourceBadge[s] ?? "bg-slate-100 text-slate-600 border-slate-200"}`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 ml-4 flex-shrink-0">
                  <span className="text-[12px] font-bold bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full">
                    {ag.count} alerts
                  </span>
                  <span className="font-mono text-[11px] font-bold bg-violet-100 text-violet-700 border border-violet-200 px-2 py-0.5 rounded">
                    {ag.fixPr}
                  </span>
                  <span
                    className={`text-slate-400 text-xs transition-transform inline-block ml-1 ${isOpen ? "rotate-90" : ""}`}
                  >
                    ▶
                  </span>
                </div>
              </button>

              {/* Body */}
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50 px-6 py-5">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Timeline */}
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        Alert Timeline
                      </p>
                      <div className="flex flex-col">
                        {ag.timeline.map((t, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0"
                          >
                            <div
                              className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${severityDot[ag.severity]}`}
                            />
                            <span className="text-[11px] text-slate-400 whitespace-nowrap min-w-[44px]">
                              {t.time}
                            </span>
                            <span className="text-[12.5px] text-slate-600">{t.msg}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* RCA + Fix */}
                    <div className="flex flex-col gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          Root Cause Analysis
                        </p>
                        <div className="text-[13px] leading-relaxed text-orange-900 bg-orange-50 border border-orange-200 border-l-[3px] border-l-orange-400 rounded-md p-3">
                          {ag.rca}
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          Auto-Fix PR
                        </p>
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <span className="font-mono text-[11px] font-bold bg-violet-100 text-violet-700 border border-violet-200 px-2 py-0.5 rounded">
                            {ag.fixPr}
                          </span>
                          <span className="text-[13px] text-slate-500">{ag.fixPrTitle}</span>
                          <span className="text-[11px] font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
                            Awaiting Review
                          </span>
                        </div>
                        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                          <span className="text-sm">🤖</span>
                          <span className="text-[12.5px] text-emerald-800">
                            <strong>Auto-triaged:</strong> {ag.triageStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
