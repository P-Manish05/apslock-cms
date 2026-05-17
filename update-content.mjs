const TOKEN = "6f15bb9f28c3f8783736001d8c2adafb8611d0253de89a23e745fe4da5da6ffff2f9f61460b9dc8a4b1760e4690cb2ac6fd8f90d9e7c59283221643b14f959de03c453a1d245aff049df76ec15dbb7fb7d8b9791784d94472ff0245742cadfd9b091e8a2f7b8c65abd2b37c8625cad52cc48a8715755585a8e1388291da62d4c";
const BASE = "http://localhost:1337/api";

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${TOKEN}`,
};

const blogs = [
  {
    documentId: "o10nn4onu780i5ilu7f1n7nr",
    content: [
      { type: "heading", level: 2, children: [{ type: "text", text: "The Problem Nobody Warns You About" }] },
      { type: "paragraph", children: [{ type: "text", text: "Building a design system feels like solving a problem. It is. But six months later, the real problem begins." }] },
      { type: "paragraph", children: [{ type: "text", text: "You have components nobody uses. Tokens that drifted. A Figma file that's three versions behind the codebase. And six teams all doing things their way because the system didn't cover their edge case." }] },
      { type: "paragraph", children: [{ type: "text", text: "This is normal. This is scale." }] },
      { type: "heading", level: 2, children: [{ type: "text", text: "01 — Adoption is the Real Work" }] },
      { type: "paragraph", children: [{ type: "text", text: "A design system nobody uses is just a library. The technical part — building components, defining tokens, writing documentation — is maybe 30% of the job." }] },
      { type: "paragraph", children: [{ type: "text", text: "The other 70% is change management. Getting designers to stop using personal component libraries. Getting engineers to pull from the system instead of writing one-off CSS. Getting product managers to understand why consistency has business value." }] },
      { type: "paragraph", children: [{ type: "text", text: "That's not a design problem. That's a people problem." }] },
      { type: "heading", level: 2, children: [{ type: "text", text: "02 — Version Control Will Save You" }] },
      { type: "paragraph", children: [{ type: "text", text: "The moment your system is used across more than one product, versioning becomes non-negotiable. Without it, a button change in one product breaks three others." }] },
      { type: "paragraph", children: [{ type: "text", text: "Treat your design system like a product. Give it a changelog. Use semantic versioning. Announce breaking changes. Your future self will thank you." }] },
      { type: "heading", level: 2, children: [{ type: "text", text: "03 — Documentation is a Product Too" }] },
      { type: "paragraph", children: [{ type: "text", text: "Bad documentation kills good systems. If a component exists but nobody knows how to use it, it doesn't exist. Write documentation for the person who just joined the team yesterday. Assume nothing. Show examples. Show what not to do." }] },
      { type: "heading", level: 2, children: [{ type: "text", text: "04 — Know When to Break the System" }] },
      { type: "paragraph", children: [{ type: "text", text: "A design system is not a prison. It should cover 80% of cases exceptionally well. The other 20% — the edge cases, the one-off campaigns, the experimental features — sometimes need to break the rules. That's fine. Document the exception. Don't let it become the norm." }] },
      { type: "heading", level: 2, children: [{ type: "text", text: "The Only Metric That Matters" }] },
      { type: "paragraph", children: [{ type: "text", text: "Does the system make your team faster without making your product worse? If yes — it's working. Everything else is noise." }] },
    ],
  },
];

for (const blog of blogs) {
  const res = await fetch(`${BASE}/blog-posts/${blog.documentId}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ data: { content: blog.content } }),
  });
  const data = await res.json();
  if (data.error) {
    console.error("Error:", data.error.message);
  } else {
    console.log("✅ Updated:", data.data?.title, "| updatedAt:", data.data?.updatedAt);
  }
}
