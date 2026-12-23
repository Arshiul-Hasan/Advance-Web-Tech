"use client";
import { useState, useEffect, type FormEvent } from "react";
import { validate, type FormValues } from "./validate";
import FormField, { inputStyles } from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard, { type Pass } from "./components/PassCard";

const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];
const storageKey = "transportPass";

const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

type Touched = Partial<Record<keyof FormValues, boolean>>;

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Touched>({});
  const [pass, setPass] = useState<Pass | null>(null);

  // errors are calculated on every render, so they update while typing
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;

  // show the last saved application after reload
  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem(storageKey);
      if (saved) setPass(JSON.parse(saved));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  function handleChange(field: keyof FormValues, value: string | boolean) {
    setValues({ ...values, [field]: value });
  }

  function handleBlur(field: keyof FormValues) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({
      fullName: true,
      studentId: true,
      email: true,
      mobile: true,
      route: true,
      slot: true,
      months: true,
      password: true,
      confirmPassword: true,
      terms: true,
    });

    if (Object.keys(validate(values)).length > 0) return;

    // the password is not saved
    const newPass = {
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: values.months,
    };
    localStorage.setItem(storageKey, JSON.stringify(newPass));
    setPass(newPass);
  }

  function handleReset() {
    localStorage.removeItem(storageKey);
    setValues(emptyValues);
    setTouched({});
    setPass(null);
  }

  const routeStatus = !touched.route ? "normal" : errors.route ? "error" : "valid";

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      {pass ? (
        <PassCard pass={pass} onReset={handleReset} />
      ) : (
        <form onSubmit={handleSubmit} noValidate className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-lg">
          <h1 className="mb-6 text-2xl font-bold text-gray-800">AIUB Transport Pass</h1>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Full Name" name="fullName" type="text" value={values.fullName}
              error={errors.fullName} touched={touched.fullName}
              onChange={(value) => handleChange("fullName", value)} onBlur={() => handleBlur("fullName")} />

            <FormField label="Student ID" name="studentId" type="text" placeholder="23-51234-1" value={values.studentId}
              error={errors.studentId} touched={touched.studentId}
              onChange={(value) => handleChange("studentId", value)} onBlur={() => handleBlur("studentId")} />

            <FormField label="AIUB Email" name="email" type="email" placeholder="name@student.aiub.edu" value={values.email}
              error={errors.email} touched={touched.email}
              onChange={(value) => handleChange("email", value)} onBlur={() => handleBlur("email")} />

            <FormField label="Mobile" name="mobile" type="tel" placeholder="01XXXXXXXXX" value={values.mobile}
              error={errors.mobile} touched={touched.mobile}
              onChange={(value) => handleChange("mobile", value)} onBlur={() => handleBlur("mobile")} />

            <div>
              <label htmlFor="route" className="mb-1 block text-sm font-medium text-gray-700">Route</label>
              <select
                id="route"
                value={values.route}
                onChange={(e) => handleChange("route", e.target.value)}
                onBlur={() => handleBlur("route")}
                className={inputStyles[routeStatus]}
              >
                <option value="">Select a route</option>
                {routes.map((route) => (
                  <option key={route} value={route}>{route}</option>
                ))}
              </select>
              {touched.route && errors.route && <p className="mt-1 text-xs text-red-600">{errors.route}</p>}
            </div>

            <div>
              <p className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</p>
              <div className="flex flex-wrap gap-4 py-2">
                {slots.map((slot) => (
                  <label key={slot} className="flex items-center gap-1 text-sm">
                    <input
                      type="radio"
                      name="slot"
                      value={slot}
                      checked={values.slot === slot}
                      onChange={(e) => handleChange("slot", e.target.value)}
                      onBlur={() => handleBlur("slot")}
                    />
                    {slot}
                  </label>
                ))}
              </div>
              {touched.slot && errors.slot && <p className="mt-1 text-xs text-red-600">{errors.slot}</p>}
            </div>

            <FormField label="Months" name="months" type="number" placeholder="1 to 6" value={values.months}
              error={errors.months} touched={touched.months}
              onChange={(value) => handleChange("months", value)} onBlur={() => handleBlur("months")} />

            <div>
              <FormField label="Password" name="password" type="password" value={values.password}
                error={errors.password} touched={touched.password}
                onChange={(value) => handleChange("password", value)} onBlur={() => handleBlur("password")} />
              <StrengthMeter password={values.password} />
            </div>

            <FormField label="Confirm Password" name="confirmPassword" type="password" value={values.confirmPassword}
              error={errors.confirmPassword} touched={touched.confirmPassword}
              onChange={(value) => handleChange("confirmPassword", value)} onBlur={() => handleBlur("confirmPassword")} />

            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={values.terms}
                  onChange={(e) => handleChange("terms", e.target.checked)}
                  onBlur={() => handleBlur("terms")}
                />
                I accept the transport rules
              </label>
              {touched.terms && errors.terms && <p className="mt-1 text-xs text-red-600">{errors.terms}</p>}
            </div>
          </div>

          {errorCount > 0 && (
            <p className="mt-4 text-sm text-orange-600">
              {errorCount === 1 ? "1 field needs attention" : errorCount + " fields need attention"}
            </p>
          )}

          <button
            type="submit"
            disabled={errorCount > 0}
            className="mt-2 w-full cursor-pointer rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Apply
          </button>
        </form>
      )}
    </main>
  );
}