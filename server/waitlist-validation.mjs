export const MAX_WAITLIST_BODY_BYTES = 4_096;

export function parseWaitlistSignup(body) {
  let values;
  try {
    values = JSON.parse(body);
  } catch {
    return { error: 'The submission could not be read.' };
  }

  const fields = ['email', 'name', 'company', 'role'];
  if (!values || typeof values !== 'object' || Array.isArray(values)
      || fields.some((field) => values[field] != null && typeof values[field] !== 'string')) {
    return { error: 'Please check the form fields.' };
  }
  const { email, name, company, role } = Object.fromEntries(
    fields.map((field) => [field, (values[field] ?? '').trim()]),
  );
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if ([name, company, role].some((value) => value.length > 160)) {
    return { error: 'Use 160 characters or fewer for each optional field.' };
  }
  return { signup: { email: email.toLowerCase(), name, company, role } };
}
