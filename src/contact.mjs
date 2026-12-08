export const contactEmail = "mishra.vaibhav6@gmail.com";
export const contactHref = `mailto:${contactEmail}`;

export function waitlistDraftHref({ email, name, company, role }) {
  // Put visitor-supplied data only in the body, never in address or header fields.
  const singleLine = (value = "") => value.toWellFormed()
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, " ").trim();
  const subject = "FridayGate early access request";
  const body = [
    "Hi FridayGate,",
    "",
    "I'd like to request early access. Here are my details:",
    "",
    `Work email: ${singleLine(email)}`,
    `Name: ${singleLine(name) || "Not provided"}`,
    `Company: ${singleLine(company) || "Not provided"}`,
    `Role: ${singleLine(role) || "Not provided"}`,
  ].join("\r\n");
  return `${contactHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
