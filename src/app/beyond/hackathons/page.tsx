import Image from "next/image";
import { DetailShell, Section } from "@/components/DetailShell";

export default function HackathonsPage() {
  return (
    <DetailShell
      backHref="/beyond"
      backLabel="Beyond"
      eyebrow="Beyond · 01"
      title="Summits & Hackathons"
      meta="Mumbai Tech Week '25 · AI Impact Summit '26 · OpenAI x NxtWave Buildathon"
      image="/images/hackathons/summit-pitch.jpg"
      imageAlt="Deepika pitching on stage at the summit and buildathon"
    >
      <p className="text-lg text-neutral-900 font-medium leading-8">
        Hackathons are where ideas go from zero to working prototype — under a deadline,
        with a team, in front of people who ask hard questions.
      </p>

      <Section title="Mumbai Tech Week '25">
        <p>
          Pitched to the IT Minister and engaged directly with founders and leaders from
          OYO, Meta, AWS and Essential AI. Two lessons stayed: tech is about solving real
          problems, and great builders execute relentlessly.
        </p>
        <a
          href="https://www.linkedin.com/posts/deepika-mundla_mumbaitechweek-genaiclub-niatindia-activity-7317550310082625549-s0yV"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 font-inter text-sm font-bold underline underline-offset-4 hover:text-gaude-orange"
        >
          View post ↗
        </a>
      </Section>

      <Section title="AI Impact Summit '26 — Top 15">
        <p>
          Selected for a national-level OpenAI hackathon and attended global AI discussions
          with NVIDIA and Meta on responsible AI and real-world application building.
        </p>
        <div className="flex flex-wrap gap-4 mt-3">
          <a href="https://www.linkedin.com/posts/deepika-mundla_indiaaiimpactsummit2026-aiforall-aiimpactsummit-activity-7430545863195705344-gCsf" target="_blank" rel="noopener noreferrer" className="font-inter text-sm font-bold underline underline-offset-4 hover:text-gaude-orange">Summit ↗</a>
          <a href="https://www.linkedin.com/posts/deepika-mundla_openaiacademyxnxtwavebuildathon-openai-nxtwave-activity-7431360086393966593-v9PJ" target="_blank" rel="noopener noreferrer" className="font-inter text-sm font-bold underline underline-offset-4 hover:text-gaude-orange">Hackathon ↗</a>
        </div>
      </Section>

      <Section title="Pictures from LinkedIn">
        <div className="grid sm:grid-cols-2 gap-4">
          <figure className="border border-neutral-200 bg-white p-2">
            <Image src="/images/hackathons/linkedin-mtw.jpg" alt="Deepika at Mumbai Tech Week 2025" width={900} height={675} className="w-full h-auto" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Mumbai Tech Week &apos;25 — LinkedIn post photo</figcaption>
          </figure>
          <figure className="border border-neutral-200 bg-white p-2">
            <Image src="/images/hackathons/linkedin-summit.jpg" alt="Deepika at AI Impact Summit 2026" width={900} height={1100} className="w-full h-auto" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">AI Impact Summit &apos;26 — LinkedIn post photo</figcaption>
          </figure>
          <figure className="border border-neutral-200 bg-white p-2 sm:col-span-2">
            <Image src="/images/hackathons/linkedin-buildathon.jpg" alt="Deepika at the OpenAI x NxtWave Buildathon" width={1100} height={500} className="w-full h-auto" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">OpenAI x NxtWave Buildathon finalist — LinkedIn post photo</figcaption>
          </figure>
        </div>
      </Section>

      <Section title="ISMIGS — governance intelligence">
        <p>
          India State Macro Intelligence and Governance System: macroeconomic, agricultural,
          energy and industrial datasets combined into decision-ready insights for state-level
          governance. Built with Harsha Polina at the OpenAI x NxtWave Buildathon.
        </p>
      </Section>

      <Section title="WeA — AI automation suite">
        <p>
          An automation platform for freelancers and creative agencies using n8n + AI:
          client outreach, invoicing, agency operations and AI-powered content creation.
          Also built with Harsha Polina.
        </p>
        <figure className="border border-neutral-200 bg-white p-2 mt-4">
          <Image src="/images/hackathons/wea.jpg" alt="Team holding the OpenAI x NxtWave Buildathon finalist trophy" width={900} height={600} className="w-full h-auto" />
          <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">National finalist trophy — OpenAI x NxtWave Buildathon</figcaption>
        </figure>
      </Section>

      <p className="font-syne font-bold text-neutral-900">
        From idea to prototype to pitch — every hackathon taught something different.
      </p>
    </DetailShell>
  );
}
