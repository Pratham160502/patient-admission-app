import { useState } from "react";
import { validate, todayLocal } from "../validation";

const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

const emptyForm = {
  name: "", age: "", gender: "", ward: "",
  department: "", doctor: "", admissionDate: "",
};

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

export default function PatientForm({ meta, patient, onSave, onClose }) {
  const [form, setForm] = useState(
    patient
      ? {
          name: patient.name,
          age: String(patient.age),
          gender: patient.gender,
          ward: patient.ward,
          department: patient.department,
          doctor: patient.doctor,
          admissionDate: patient.admissionDate,
        }
      : emptyForm
  );
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    setServerError("");
    try {
      await onSave({ ...form, name: form.name.trim(), age: Number(form.age) });
    } catch (err) {
      setErrors(err.fieldErrors || {});
      setServerError(err.message);
      setSaving(false);
    }
  };

  const select = (name, options, placeholder) => (
    <select name={name} value={form[name]} onChange={change} className={inputCls}>
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-slate-900">
          {patient ? "Edit Patient" : "Add Patient"}
        </h2>

        <form onSubmit={submit} noValidate className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Name" error={errors.name}>
              <input name="name" value={form.name} onChange={change} className={inputCls} />
            </Field>
          </div>

          <Field label="Age" error={errors.age}>
            <input name="age" type="number" min="0" max="120"
              value={form.age} onChange={change} className={inputCls} />
          </Field>

          <Field label="Gender" error={errors.gender}>
            {select("gender", meta.genders, "Select gender")}
          </Field>

          <Field label="Ward" error={errors.ward}>
            {select("ward", meta.wards, "Select ward")}
          </Field>

          <Field label="Department" error={errors.department}>
            {select("department", meta.departments, "Select department")}
          </Field>

          <Field label="Doctor" error={errors.doctor}>
            {select("doctor", meta.doctors, "Select doctor")}
          </Field>

          <Field label="Admission Date" error={errors.admissionDate}>
            <input name="admissionDate" type="date" max={todayLocal()}
              value={form.admissionDate} onChange={change} className={inputCls} />
          </Field>

          {serverError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">
              {serverError}
            </p>
          )}

          <div className="flex justify-end gap-3 sm:col-span-2">
            <button type="button" onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60">
              {saving ? "Saving..." : patient ? "Update" : "Add Patient"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}