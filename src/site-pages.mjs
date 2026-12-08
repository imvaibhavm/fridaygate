export const origin = "https://fridaygate.com";
export const docsUrl = "https://fridaygate.mintlify.app/";

export const home = {
  path: "/",
  title: "FridayGate — AI Security and Authorization for Enterprise AI",
  description: "Control what AI can see and what agents can do. FridayGate enforces identity, data protection, model routing and tool approval policies across AI workflows.",
};

export const agentAuthorization = {
  path: "/ai-agent-tool-authorization/",
  title: "AI Agent Tool Authorization and Human Approval | FridayGate",
  heading: "AI agent tool authorization",
  description: "See how FridayGate checks identity, scope and tenant before an AI agent can call a tool, and rechecks permissions after human approval.",
  summary: "Put a policy check between an agent’s tool proposal and execution. Require a human decision for high-impact actions.",
};

export const piiMasking = {
  path: "/pii-masking-before-llm-inference/",
  title: "PII Masking Before LLM Inference | FridayGate",
  heading: "PII masking before LLM inference",
  description: "See how FridayGate masks recognized IP addresses, emails and phone numbers before they reach an LLM, then inspects the reply and records the decision.",
  summary: "See the original request, the masked text a model can receive, and an example reply—all using synthetic data.",
};

export const guides = [agentAuthorization, piiMasking];
export const publicPages = [home, ...guides];

export function pageForPath(pathname) {
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return publicPages.find((page) => page.path === path);
}
