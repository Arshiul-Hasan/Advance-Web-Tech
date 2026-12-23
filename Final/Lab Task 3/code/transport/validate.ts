export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export function validate(values: FormValues) {
  const errors: FormErrors = {};
  const name = values.fullName.trim();

  if (name.length < 3 || !/^[A-Za-z ]+$/.test(name)) {
    errors.fullName = "Enter your full name (letters only)";
  }
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }
  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email)) {
    errors.email = "Use your AIUB student email";
  }
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }
  if (values.route === "") {
    errors.route = "Select a route";
  }
  if (values.slot === "") {
    errors.slot = "Choose a pickup slot";
  }
  if (!/^[1-6]$/.test(values.months)) {
    errors.months = "Months must be 1 to 6";
  }
  if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(values.password)) {
    errors.password = "Weak password";
  }
  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}