const notificationUrl = "https://fridaygate.com/";
const formName = "fridaygate-waitlist";

export async function forwardWaitlistSignup(signup, fetchImpl = fetch) {
  // The URL and form are fixed: callers cannot control where details go.
  const body = new URLSearchParams({ "form-name": formName, ...signup });
  const result = await fetchImpl(notificationUrl, {
    method: "POST",
    body,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    redirect: "manual",
    signal: AbortSignal.timeout(7_000),
  });
  // Netlify accepts AJAX submissions with a 2xx. Do not follow unexpected
  // redirects with form data, or treat those as notification success.
  if (!result.ok) throw new Error("Netlify did not accept the notification.");
}
