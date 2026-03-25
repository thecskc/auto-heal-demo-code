"use client";

import { useState } from "react";
import { prAnalysis, type GeneratedScenario } from "../data/mock";

function ScenarioRow({ s }: { s: GeneratedScenario }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-slate-100 last:border-0 pl-4">
      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded">
        generated
      </span>
      <span className="flex-1 text-[13px] text-slate-700">{s.name}</span>
      {s.result === "pass" ? (
        <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">✓ Pass</span>
      ) : (
        <span className="text-[11px] font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded">✗ Fail</span>
      )}
    </div>
  );
}

export default function PRAnalysisSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="pr-analysis">
      <div className="flex items-center gap-3 mb-3">
        <h2 className="text-base font-bold text-slate-900">PR Analysis</h2>
        <span className="text-[11px] font-semibold bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full">
          3 PRs · 9 scenarios generated
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {prAnalysis.map((pr) => {
          const isOpen = expanded === pr.number;
          return (
            <div
              key={pr.number}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Header */}
              <button
                className="w-full flex items-start justify-between px-5 py-4 hover:bg-slate-50 transition-colors text-left"
                onClick={() => setExpanded(isOpen ? null : pr.number)}
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-bold bg-violet-100 text-violet-700 border border-violet-200 px-2.5 py-1 rounded mt-0.5 whitespace-nowrap">
                    {pr.number}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{pr.title}</div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                      <span>by {pr.author}</span>
                      <span>·</span>
                      <code className="bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-500">
                        {pr.branch}
                      </code>
                      <span>·</span>
                      <span>{pr.openedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4 flex-shrink-0 mt-0.5">
                  <span className="text-[11px] font-semibold bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded">
                    {pr.scenariosGenerated} generated
                  </span>
                  <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                    ✓ {pr.passCount}
                  </span>
                  {pr.failCount > 0 && (
                    <span className="text-[11px] font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded">
                      ✗ {pr.failCount}
                    </span>
                  )}
                  <span
                    className={`text-slate-400 text-xs transition-transform inline-block ml-1 ${isOpen ? "rotate-90" : ""}`}
                  >
                    ▶
                  </span>
                </div>
              </button>

              {/* Body */}
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50">
                  {/* Generated scenarios */}
                  <div className="px-4 py-3">
                    {pr.scenarios.map((s, i) => (
                      <ScenarioRow key={i} s={s} />
                    ))}
                  </div>

                  {/* Bugs */}
                  {pr.bugs.length > 0 ? (
                    <div className="border-t border-slate-200 bg-white px-5 py-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        Bugs Found ({pr.bugs.length})
                      </p>
                      <div className="flex flex-col gap-5">
                        {pr.bugs.map((bug, i) => (
                          <div key={i}>
                            <div className="text-[13px] leading-relaxed text-rose-900 bg-rose-50 border border-rose-200 border-l-[3px] border-l-rose-500 rounded-md p-3 mb-2">
                              {bug.bug}
                            </div>
                            <div className="text-[13px] leading-relaxed text-orange-900 bg-orange-50 border border-orange-200 border-l-[3px] border-l-orange-400 rounded-md p-3 mb-3">
                              {bug.rca}
                            </div>
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                Auto-Fix PR
                              </span>
                              <span className="font-mono text-[11px] font-bold bg-violet-100 text-violet-700 border border-violet-200 px-2 py-0.5 rounded">
                                {bug.fixPr}
                              </span>
                              <span className="text-[13px] text-slate-500">{bug.fixPrTitle}</span>
                              <span className="text-[11px] font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
                                Awaiting Review
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="border-t border-slate-100 bg-white px-5 py-4 text-sm text-slate-400">
                      ✓ All generated scenarios passed. No bugs found.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
