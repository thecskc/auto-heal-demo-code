const stats = [
  {
    icon: "🧪",
    iconBg: "bg-violet-100",
    label: "Defined Scenarios",
    value: "8",
    pills: [
      { label: "6 passing", color: "bg-emerald-100 text-emerald-700" },
      { label: "2 failing", color: "bg-red-100 text-red-700" },
    ],
  },
  {
    icon: "✅",
    iconBg: "bg-emerald-100",
    label: "Runs Today",
    value: "24",
    pills: [{ label: "↑ 83% pass rate", color: "bg-emerald-100 text-emerald-700" }],
  },
  {
    icon: "⤷",
    iconBg: "bg-blue-100",
    label: "PRs Analyzed",
    value: "3",
    pills: [{ label: "5 bugs found", color: "bg-red-100 text-red-700" }],
  },
  {
    icon: "🔔",
    iconBg: "bg-red-100",
    label: "Active Alert Groups",
    value: "3",
    pills: [{ label: "16 total alerts", color: "bg-amber-100 text-amber-700" }],
  },
];

export default function StatsRow() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
        >
          <div className={`w-9 h-9 ${s.iconBg} rounded-lg flex items-center justify-center text-lg mb-3`}>
            {s.icon}
          </div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">
            {s.label}
          </div>
          <div className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
            {s.value}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {s.pills.map((p) => (
              <span
                key={p.label}
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${p.color}`}
              >
                {p.label}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
