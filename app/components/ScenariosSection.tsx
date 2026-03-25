"use client";

import React, { useState } from "react";
import { scenarios, recentRuns, type ScenarioRun } from "../data/mock";

function PassBadge({ result }: { result: "pass" | "fail" }) {
  return result === "pass" ? (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
      ✓ Pass
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-red-100 text-red-700">
      ✗ Fail
    </span>
  );
}

function BugDetail({ run }: { run: ScenarioRun }) {
  return (
    <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Bug Detected
          </p>
          <div className="text-[13px] leading-relaxed text-rose-900 bg-rose-50 border border-rose-200 border-l-[3px] border-l-rose-500 rounded-md p-3">
            {run.bug}
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Root Cause Analysis
          </p>
          <div className="text-[13px] leading-relaxed text-orange-900 bg-orange-50 border border-orange-200 border-l-[3px] border-l-orange-400 rounded-md p-3">
            {run.rca}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Auto-Fix PR
        </span>
        <span className="font-mono text-[11px] font-bold bg-violet-100 text-violet-700 border border-violet-200 px-2 py-0.5 rounded">
          {run.fixPr}
        </span>
        <span className="text-[13px] text-slate-500">{run.fixPrTitle}</span>
        <span className="text-[11px] font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
          Awaiting Review
        </span>
      </div>
    </div>
  );
}

function DefinedTab() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const failRuns = Object.fromEntries(
    recentRuns
      .filter((r) => r.result === "fail")
      .map((r) => [r.scenarioId, r])
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 w-20">ID</th>
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Scenario</th>
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 w-28">Status</th>
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 w-32">Last Run</th>
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 w-24">Result</th>
            <th className="w-8" />
          </tr>
        </thead>
        <tbody>
          {scenarios.map((s) => {
            const run = failRuns[s.id];
            const isOpen = expanded === s.id;
            return (
              <React.Fragment key={s.id}>
                <tr
                  onClick={() => run && setExpanded(isOpen ? null : s.id)}
                  className={`border-b border-slate-100 last:border-0 transition-colors ${run ? "cursor-pointer hover:bg-slate-50" : ""}`}
                >
                  <td className="px-4 py-3">
                    <span className="font-mono text-[11px] font-bold text-indigo-600">{s.id}</span>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-800 max-w-xs">{s.name}</td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] font-semibold bg-violet-100 text-violet-700 px-2 py-0.5 rounded">
                      Active
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{s.lastRun}</td>
                  <td className="px-4 py-3">
                    <PassBadge result={s.result} />
                  </td>
                  <td className="px-4 py-3 text-slate-300 text-xs">
                    {run && (
                      <span className={`transition-transform inline-block ${isOpen ? "rotate-90" : ""}`}>▶</span>
                    )}
                  </td>
                </tr>
                {run && isOpen && (
                  <tr className="border-b border-slate-100">
                    <td colSpan={6} className="p-0">
                      <BugDetail run={run} />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RunsTab() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Scenario</th>
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 w-36">Run At</th>
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 w-24">Result</th>
            <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 w-36">Bugs Found</th>
            <th className="w-8" />
          </tr>
        </thead>
        <tbody>
          {recentRuns.map((run) => {
            const isOpen = expanded === run.id;
            return (
              <React.Fragment key={run.id}>
                <tr
                  onClick={() => run.result === "fail" && setExpanded(isOpen ? null : run.id)}
                  className={`border-b border-slate-100 last:border-0 transition-colors ${run.result === "fail" ? "cursor-pointer hover:bg-slate-50" : ""}`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-indigo-600">{run.scenarioId}</span>
                      <span className="text-sm font-medium text-slate-700 truncate max-w-xs">{run.scenarioName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{run.runAt}</td>
                  <td className="px-4 py-3">
                    <PassBadge result={run.result} />
                  </td>
                  <td className="px-4 py-3">
                    {run.bug ? (
                      <span className="text-[11px] font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded">
                        1 bug found
                      </span>
                    ) : (
                      <span className="text-slate-300 text-sm">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-300 text-xs">
                    {run.result === "fail" && (
                      <span className={`transition-transform inline-block ${isOpen ? "rotate-90" : ""}`}>▶</span>
                    )}
                  </td>
                </tr>
                {run.result === "fail" && isOpen && (
                  <tr className="border-b border-slate-100">
                    <td colSpan={5} className="p-0">
                      <BugDetail run={run} />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function ScenariosSection() {
  const [tab, setTab] = useState<"defined" | "runs">("defined");

  return (
    <section id="scenarios">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-bold text-slate-900">Scenario Library</h2>
          <span className="text-[11px] font-semibold bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full">
            8 scenarios
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5 bg-slate-100 border border-slate-200 p-1 rounded-lg">
            {(["defined", "runs"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all capitalize ${
                  tab === t
                    ? "bg-white shadow-sm text-slate-800"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {t === "defined" ? "Defined" : "Recent Runs"}
              </button>
            ))}
          </div>
          <button className="text-xs font-medium border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 px-3 py-1.5 rounded-lg transition-colors">
            + Add Scenario
          </button>
        </div>
      </div>

      {tab === "defined" ? <DefinedTab /> : <RunsTab />}
    </section>
  );
}
