import { useCallback, useEffect, useState } from "react";
import * as api from "./api";
import Filters from "./components/Filters";
import PatientForm from "./components/PatientForm";
import PatientList from "./components/PatientList";
import ConfirmDialog from "./components/ConfirmDialog";

const noFilters = { search: "", ward: "", department: "", doctor: "" };

export default function App() {
  const [meta, setMeta] = useState(null);
  const [patients, setPatients] = useState([]);
  const [filters, setFilters] = useState(noFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  // Load dropdown options once
  useEffect(() => {
    api.getMeta().then(setMeta).catch(() => setError("Cannot reach the server. Please try again later."));
  }, []);

  // Load patients (debounced so typing in search doesn't fire a request per key)
  const load = useCallback(async () => {
    try {
      setPatients(await api.getPatients(filters));
      setError("");
    } catch {
      setError("Could not load patients. Please check that the server is running.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (p) => { setEditing(p); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditing(null); };

  const handleSave = async (data) => {
    const wasEdit = Boolean(editing);
    if (wasEdit) await api.updatePatient(editing.id, data);
    else await api.createPatient(data);
    closeForm();
    showToast(wasEdit ? "Patient updated" : "Patient added");
    load();
  };

  const handleDischarge = async (p) => {
    try {
      await api.dischargePatient(p.id);
      showToast(`${p.name} marked as discharged`);
      load();
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleDelete = async () => {
    setDeleteBusy(true);
    try {
      await api.deletePatient(deleting.id);
      showToast("Patient deleted");
      setDeleting(null);
      load();
    } catch (err) {
      showToast(err.message);
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Patient Admission</h1>
            <p className="text-sm text-slate-500">Manage admitted patients</p>
          </div>
          <button
            onClick={openAdd}
            disabled={!meta}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            + Add Patient
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-6">
        {meta && <Filters meta={meta} filters={filters} onChange={setFilters} />}

        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        {loading ? (
          <p className="py-10 text-center text-slate-500">Loading patients...</p>
        ) : (
          <>
            <p className="text-sm text-slate-500">
              {patients.length} patient{patients.length === 1 ? "" : "s"}
            </p>
            <PatientList
              patients={patients}
              onEdit={openEdit}
              onDischarge={handleDischarge}
              onDelete={setDeleting}
            />
          </>
        )}
      </main>

      {formOpen && meta && (
        <PatientForm meta={meta} patient={editing} onSave={handleSave} onClose={closeForm} />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete patient?"
          message={`Are you sure you want to delete ${deleting.name}? This cannot be undone.`}
          confirmLabel="Delete"
          busy={deleteBusy}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}