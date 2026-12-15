export function todayLocal() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

const labels = {
  gender: "Gender",
  ward: "Ward",
  department: "Department",
  doctor: "Doctor",
};

export function validate(form) {
  const errors = {};
  const name = form.name.trim();

  if (!name) errors.name = "Name is required";
  else if (!/^[A-Za-z]+( [A-Za-z]+)*$/.test(name))
    errors.name = "Name must contain letters only";

  if (form.age === "") errors.age = "Age is required";
  else if (!/^\d+$/.test(String(form.age)) || Number(form.age) > 120)
    errors.age = "Age must be between 0 and 120";

  Object.keys(labels).forEach((key) => {
    if (!form[key]) errors[key] = `${labels[key]} is required`;
  });

  if (!form.admissionDate) errors.admissionDate = "Admission date is required";
  else if (form.admissionDate > todayLocal())
    errors.admissionDate = "Admission date cannot be in the future";

  return errors;
}