import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, CheckCircle2, Mail } from "lucide-react";
import { toast } from "sonner";
import { contactEmail, waitlistDraftHref } from "@/contact.mjs";

export default function Waitlist() {
  const [form, setForm] = useState({ email: "", name: "", company: "", role: "" });
  const [loading, setLoading] = useState(false);
  const [draftHref, setDraftHref] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("/api/waitlist/count")
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (Number.isSafeInteger(data?.count)) setCount(data.count); })
      .catch(() => {});
  }, []);

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email) {
      toast.error("Please enter your work email.");
      return;
    }
    setLoading(true);
    let href;
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      href = waitlistDraftHref(form);
      setDraftHref(href);
      setCount(result.count);
      toast.success("You're on the waitlist.");
    } catch (err) {
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
    if (href) {
      // Some browsers block external-app navigation after an asynchronous request.
      // The success state always offers the same link as a direct user action.
      try { window.location.assign(href); } catch { /* The signup is already saved. */ }
    }
  };

  return (
    <section
      id="waitlist"
      data-testid="waitlist"
      className="relative py-24 md:py-36 border-t border-white/5 overflow-hidden"
    >
      {/* halo */}
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full blur-3xl opacity-60 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.18), rgba(122,82,255,0.10) 40%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 md:px-10 text-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
          AI is becoming an execution layer
        </span>

        <motion.h2
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display mt-6 text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter text-white"
        >
          Give it a
          <br />
          security{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #00E5FF 0%, #7A52FF 60%, #FFB020 100%)",
            }}
          >
            layer
          </span>
          .
        </motion.h2>

        <p className="mt-6 text-[#a1a1aa] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Friday brings identity, policy, data protection, model governance and
          agent authorization into one security plane.
        </p>
        <p className="mt-3 font-mono text-[11px] md:text-xs uppercase tracking-[0.22em] text-[#00E5FF]/80">
          Govern what AI can see · Control what AI can do · Prove what happened
        </p>

        {draftHref ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            data-testid="waitlist-success"
            className="mt-10 mx-auto max-w-md rounded-2xl border border-[#00E676]/30 bg-[#00E676]/[0.06] p-8"
          >
            <CheckCircle2 className="h-10 w-10 mx-auto text-[#00E676]" strokeWidth={1.4} />
            <div className="font-display mt-4 text-2xl text-white" role="status">You&apos;re on the waitlist.</div>
            <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
              To email your details to FridayGate, press <strong>Send</strong> in your mail app.
              If a draft didn&apos;t open, use the link below.
            </p>
            <a
              href={draftHref}
              data-testid="waitlist-email-draft"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-medium text-[#00E5FF] hover:border-[#00E5FF]/40"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Open email draft
            </a>
            <p className="mt-3 break-words text-xs text-[#a1a1aa]">Recipient: {contactEmail}</p>
          </motion.div>
        ) : (
          <form
            method="post"
            onSubmit={submit}
            aria-describedby="waitlist-email-note"
            data-testid="waitlist-form"
            className="mt-10 mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#0a0a0e]/70 backdrop-blur-xl p-6 md:p-8 text-left"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <Field
                label="Work email"
                required
                type="email"
                maxLength={254}
                placeholder="you@company.com"
                value={form.email}
                onChange={onChange("email")}
                testId="waitlist-email"
              />
              <Field
                label="Name"
                type="text"
                maxLength={160}
                placeholder="Your name"
                value={form.name}
                onChange={onChange("name")}
                testId="waitlist-name"
              />
              <Field
                label="Company"
                type="text"
                maxLength={160}
                placeholder="Acme Corp"
                value={form.company}
                onChange={onChange("company")}
                testId="waitlist-company"
              />
              <Field
                label="Role"
                type="text"
                maxLength={160}
                placeholder="Head of Security"
                value={form.role}
                onChange={onChange("role")}
                testId="waitlist-role"
              />
            </div>
            <p id="waitlist-email-note" className="mt-4 text-xs leading-relaxed text-[#a1a1aa]">
              Joining saves your signup and opens an email draft with these details.
              Nothing is emailed until you press Send.
            </p>

            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">
                {count > 0 ? `${count.toLocaleString()} on the waitlist` : "Friday early access"}
              </span>
              <button
                type="submit"
                data-testid="waitlist-submit"
                disabled={loading}
                className="group inline-flex items-center gap-2 rounded-full bg-[#00E5FF] px-6 py-3 text-sm font-medium text-[#030305] shadow-[0_0_60px_-15px_rgba(0,229,255,0.7)] hover:bg-[#33ecff] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Adding you…
                  </>
                ) : (
                  <>
                    Join the Friday waitlist
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">
          No spam. No sales calls. Just the launch note when we&apos;re ready.
        </p>
      </div>
    </section>
  );
}

function Field({ label, testId, required, ...rest }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa]">
        {label} {required && <span className="text-[#00E5FF]">*</span>}
      </span>
      <input
        data-testid={testId}
        required={required}
        {...rest}
        className="mt-2 w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-[#4a4a55] focus:outline-none focus:border-[#00E5FF]/60 focus:ring-2 focus:ring-[#00E5FF]/20 transition-all"
      />
    </label>
  );
}
