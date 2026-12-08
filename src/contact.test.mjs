import assert from "node:assert/strict";
import { test } from "node:test";
import { contactHref, waitlistDraftHref } from "./contact.mjs";

test("waitlist draft addresses FridayGate and includes the entered contact details", () => {
  const href = waitlistDraftHref({
    email: "jane+demo@example.com",
    name: "Jane Example",
    company: "Research & Design",
    role: "Engineering Lead",
  });
  const url = new URL(href);
  assert.equal(contactHref, "mailto:mishra.vaibhav6@gmail.com");
  assert.equal(url.protocol + url.pathname, contactHref);
  assert.equal(url.searchParams.get("subject"), "FridayGate early access request");
  assert.match(url.searchParams.get("body"), /Work email: jane\+demo@example\.com\r\nName: Jane Example\r\nCompany: Research & Design\r\nRole: Engineering Lead$/);
  assert.ok(href.includes("%0D%0A"));
});

test("values only affect the body; blanks and invalid Unicode are handled", () => {
  const url = new URL(waitlistDraftHref({
    email: "hello@example.com",
    name: "  ",
    company: "Example\r\nBcc: other@example.com &cc=other@example.com",
    role: "Dev\ud800",
  }));
  assert.equal(url.protocol + url.pathname, contactHref);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.match(url.searchParams.get("body"), /Name: Not provided\r\nCompany: Example Bcc: other@example\.com &cc=other@example\.com\r\nRole: Dev�$/);
});
