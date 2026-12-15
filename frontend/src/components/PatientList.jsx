const statusStyle = {
  ADMITTED: "bg-green-100 text-green-700",
  DISCHARGED: "bg-slate-200 text-slate-600",
};

function formatDate(d) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });
}

function Badge({ status }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[status]}`}>
      {status === "ADMITTED" ? "Admitted" : "Discharged"}
    </span>
  );
}

function Actions({ p, onEdit, onDischarge, onDelete }) {
  const btn = "rounded-md px-3 py-1.5 text-xs font-medium";
  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => onEdit(p)} className={`${btn} bg-blue-50 text-blue-700 hover:bg-blue-100`}>
        Edit
      </button>
      {p.status === "ADMITTED" && (
        <button onClick={() => onDischarge(p)} className={`${btn} bg-amber-50 text-amber-700 hover:bg-amber-100`}>
          Discharge
        </button>
      )}
      <button onClick={() => onDelete(p)} className={`${btn} bg-red-50 text-red-700 hover:bg-red-100`}>
        Delete
      </button>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="text-slate-800">{value}</dd>
    </div>
  );
}

export default function PatientList({ patients, onEdit, onDischarge, onDelete }) {
  if (patients.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        No patients found.
      </div>
    );
  }

  const actionProps = { onEdit, onDischarge, onDelete };
  const headers = ["Name", "Age", "Gender", "Ward", "Department", "Doctor", "Admitted", "Status", "Actions"];

  return (
    <>
      {/* Tablet and desktop: table */}
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {patients.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{p.name}</td>
                <td className="px-4 py-3">{p.age}</td>
                <td className="px-4 py-3">{p.gender}</td>
                <td className="px-4 py-3">{p.ward}</td>
                <td className="px-4 py-3">{p.department}</td>
                <td className="px-4 py-3">{p.doctor}</td>
                <td className="px-4 py-3 whitespace-nowrap">{formatDate(p.admissionDate)}</td>
                <td className="px-4 py-3"><Badge status={p.status} /></td>
                <td className="px-4 py-3"><Actions p={p} {...actionProps} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: cards */}
      <div className="grid gap-3 md:hidden">
        {patients.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-900">{p.name}</h3>
                <p className="text-xs text-slate-500">{p.age} yrs · {p.gender}</p>
              </div>
              <Badge status={p.status} />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Info label="Ward" value={p.ward} />
              <Info label="Department" value={p.department} />
              <Info label="Doctor" value={p.doctor} />
              <Info label="Admitted" value={formatDate(p.admissionDate)} />
            </dl>
            <div className="mt-4"><Actions p={p} {...actionProps} /></div>
          </div>
        ))}
      </div>
    </>
  );
}