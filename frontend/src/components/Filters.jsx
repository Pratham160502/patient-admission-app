const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

export default function Filters({ meta, filters, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="text"
          placeholder="Search by name..."
          value={filters.search}
          onChange={set("search")}
          className={inputCls}
        />
        <select value={filters.ward} onChange={set("ward")} className={inputCls}>
          <option value="">All wards</option>
          {meta.wards.map((w) => <option key={w}>{w}</option>)}
        </select>
        <select value={filters.department} onChange={set("department")} className={inputCls}>
          <option value="">All departments</option>
          {meta.departments.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select value={filters.doctor} onChange={set("doctor")} className={inputCls}>
          <option value="">All doctors</option>
          {meta.doctors.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>
      {hasFilters && (
        <button
          onClick={() => onChange({ search: "", ward: "", department: "", doctor: "" })}
          className="mt-3 text-sm font-medium text-blue-600 hover:underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}