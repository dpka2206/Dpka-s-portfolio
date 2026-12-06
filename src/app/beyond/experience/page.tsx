import { DetailShell, Section } from "@/components/DetailShell";

export default function ExperiencePage() {
  return (
    <DetailShell
      backHref="/beyond"
      backLabel="Beyond"
      eyebrow="Beyond · 03"
      title="Production Experience"
      meta="Backend Intern · NxtWave · On-site"
      image="/images/production-experience.jpg"
      imageAlt="Deepika working on a laptop during a production session"
    >
      <p className="text-lg text-neutral-900 font-medium leading-8">
        I work on real production systems — not practice projects. Writing and debugging
        backend code used by actual users, fixing issues that break flows, and making
        systems more reliable day by day.
      </p>

      <Section title="What I do at NxtWave">
        <ul className="list-disc pl-5 space-y-2">
          <li>Writing and debugging backend code used by actual users.</li>
          <li>Resolving API failures and improving response delays.</li>
          <li>Handling OS-level errors and issues where the impact is immediate and visible.</li>
          <li>Writing structured, robust backend logic that holds up in production.</li>
        </ul>
      </Section>

      <Section title="Beyond backend">
        <p>
          I pushed into full-stack — learning React Native and Flutter to understand how
          products come together end-to-end, from API to interface.
        </p>
        <p className="mt-4 font-syne font-bold text-neutral-900">
          Now I do not just build parts of a system — I understand the whole product.
        </p>
      </Section>
    </DetailShell>
  );
}
