// ============================================================
// 06.6 — Forms & validation
// ============================================================
import React, { useState } from "react";

// ---------- Types ----------
interface FormData {
  name: string;
  email: string;
  age: number | "";
}

interface FormErrors {
  name?: string;
  email?: string;
  age?: string;
}

// ---------- Validation ----------
function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) errors.name = "Name is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Invalid email";
  if (data.age === "" || data.age < 18)
    errors.age = "Must be 18 or older";

  return errors;
}

// ---------- Form component ----------
export default function RegistrationForm() {
  const [data, setData] = useState<FormData>({ name: "", email: "", age: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = field === "age" ? (e.target.value === "" ? "" : Number(e.target.value)) : e.target.value;
      setData((prev) => ({ ...prev, [field]: value }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      console.log("Submitted:", data);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label>Name</label>
        <input value={data.name} onChange={handleChange("name")} />
        {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
      </div>

      <div>
        <label>Email</label>
        <input value={data.email} onChange={handleChange("email")} />
        {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
      </div>

      <div>
        <label>Age</label>
        <input type="number" value={data.age} onChange={handleChange("age")} />
        {errors.age && <span style={{ color: "red" }}>{errors.age}</span>}
      </div>

      <button type="submit">Register</button>
      {submitted && <p>✅ Registered successfully!</p>}
    </form>
  );
}