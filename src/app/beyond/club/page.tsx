import Image from "next/image";
import { DetailShell, Section } from "@/components/DetailShell";

const posts = [
  {
    label: "Mumbai Tech Week post",
    href: "https://www.linkedin.com/posts/deepika-mundla_mumbaitechweek-genaiclub-niatindia-activity-7317550310082625549-s0yV",
  },
  {
    label: "AI Impact Summit post",
    href: "https://www.linkedin.com/posts/deepika-mundla_indiaaiimpactsummit2026-aiforall-aiimpactsummit-activity-7430545863195705344-gCsf",
  },
  {
    label: "OpenAI Buildathon post",
    href: "https://www.linkedin.com/posts/deepika-mundla_openaiacademyxnxtwavebuildathon-openai-nxtwave-activity-7431360086393966593-v9PJ",
  },
];

export default function ClubPage() {
  return (
    <DetailShell
      backHref="/beyond"
      backLabel="Beyond"
      eyebrow="Beyond · 04"
      title="GenAI Club"
      meta="President · GenAI Club, NIAT · Hyderabad"
      image="/images/hackathons/linkedin-mtw.jpg"
      imageAlt="Deepika at Mumbai Tech Week with the GenAI Club"
    >
      <p className="text-lg text-neutral-900 font-medium leading-8">
        I am now the President of the GenAI Club at NIAT. I started by handling the
        club&apos;s voice and social presence — now I lead the club itself: its events,
        its community, and how it shows up outside campus.
      </p>

      <Section title="What I do as President">
        <ul className="list-disc pl-5 space-y-2">
          <li>Lead the club&apos;s direction, event calendar and community.</li>
          <li>Organise AI hackathons and hands-on workshops for students.</li>
          <li>Teach complex AI in simple, usable formats — building, not just posting.</li>
          <li>Represent the club at national tech events and summits.</li>
        </ul>
      </Section>

      <Section title="Events">
        <div className="space-y-6">
          <div>
            <h3 className="font-syne font-bold text-neutral-900">GenAI Club Hackathon — 200+ projects</h3>
            <p className="mt-1">
              The hackathon organised by NIAT&apos;s GenAI Club featured over 200 AI-powered
              full-stack projects. Selected projects were showcased at Mumbai Tech Week,
              Asia&apos;s largest tech event, in front of industry leaders, investors and
              government officials.
            </p>
          </div>
          <div>
            <h3 className="font-syne font-bold text-neutral-900">Mumbai Tech Week &apos;25</h3>
            <p className="mt-1">
              We pitched our project to Shri Ashish Shelar, IT Minister of Maharashtra — a
              moment I will never forget. I met Ritesh Agarwal (CEO, OYO), had conversations
              with Harsh Jain (CEO, Dream11) and Akanksha Hazari (Founder, LoveLocal),
              connected with Sandhya Devanathan (VP, Meta), presented to Niki Parmar
              (Co-Founder, Essential AI), and spoke with Nitin Bawankule (AWS). As a
              first-semester student, standing in front of the people building the startups
              we all look up to changed what I believed was possible.
            </p>
          </div>
          <div>
            <h3 className="font-syne font-bold text-neutral-900">AI Impact Summit 2026 — Delhi</h3>
            <p className="mt-1">
              A space that brings together the people building what is next. Sessions covered
              responsible AI, policy frameworks, digital public infrastructure and
              India&apos;s role in the global AI ecosystem — with OpenAI, Google, Microsoft,
              NVIDIA, Meta, Anthropic, Google DeepMind, Infosys and IBM in the room.
            </p>
          </div>
          <div>
            <h3 className="font-syne font-bold text-neutral-900">OpenAI x NxtWave Buildathon — Delhi, Top 15</h3>
            <p className="mt-1">
              We made the Top 15 teams with ISMIGS, a governance intelligence system that
              turns government datasets into decision-ready insights — predictive signals
              for energy and agriculture, instead of static dashboards.
            </p>
          </div>
          <div>
            <h3 className="font-syne font-bold text-neutral-900">Workshops and teaching</h3>
            <p className="mt-1">
              Hands-on AI workshops and prompt-engineering sessions on campus — helping
              students go from curiosity to a working build, and breaking down complex AI
              into something they can actually use.
            </p>
          </div>
          <div>
            <h3 className="font-syne font-bold text-neutral-900">Teach AI for Impact</h3>
            <p className="mt-1">
              My teaching session under the GenAI Club: starting from a simple truth —
              AI is already around you. YouTube and Reels suggest your videos, Google Maps
              predicts traffic, face unlock recognises you, and voice assistants answer
              your questions. You are already using AI every day. From there, we go deeper:
              how it works, and how to build with it responsibly.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <figure className="border border-neutral-200 bg-white p-2">
                <Image src="/images/club/teach-ai-room.jpg" alt="Deepika leading a Teach AI for Impact session with students at laptops" width={1000} height={667} className="w-full h-auto" />
                <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Teach AI for Impact — leading the room</figcaption>
              </figure>
              <figure className="border border-neutral-200 bg-white p-2">
                <Image src="/images/club/teach-ai-impact.jpg" alt="Deepika presenting AI Is Already Around You at Teach AI for Impact" width={750} height={1000} className="w-full h-auto" />
                <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Presenting &quot;AI Is Already Around You&quot;</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Pictures">
        <div className="grid sm:grid-cols-2 gap-4">
          <figure className="border border-neutral-200 bg-white p-2">
            <Image src="/images/hackathons/linkedin-mtw.jpg" alt="Deepika at Mumbai Tech Week 2025" width={900} height={675} className="w-full h-auto" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Mumbai Tech Week &apos;25 — from my LinkedIn post</figcaption>
          </figure>
          <figure className="border border-neutral-200 bg-white p-2">
            <Image src="/images/hackathons/linkedin-summit.jpg" alt="Deepika at AI Impact Summit 2026 in Delhi" width={900} height={1100} className="w-full h-auto" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">AI Impact Summit 2026, Delhi — from my LinkedIn post</figcaption>
          </figure>
          <figure className="border border-neutral-200 bg-white p-2">
            <Image src="/images/club/club-laptop.jpg" alt="Deepika working with a student at a club session" width={1000} height={667} className="w-full h-auto" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Working through a build at a club session</figcaption>
          </figure>
          <figure className="border border-neutral-200 bg-white p-2">
            <Image src="/images/club/club-mentoring.jpg" alt="Deepika mentoring students during a hackathon session" width={1000} height={667} className="w-full h-auto" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Mentoring students mid-hackathon</figcaption>
          </figure>
          <figure className="border border-neutral-200 bg-white p-2 sm:col-span-2">
            <Image src="/images/club/club-classroom.jpg" alt="Deepika teaching a full classroom of students" width={750} height={1000} className="w-full h-auto max-h-[560px] object-cover" />
            <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Teaching a full classroom</figcaption>
          </figure>
        </div>
      </Section>

      <p className="font-syne font-bold text-neutral-900">Not just managing — leading, and building impact.</p>

      <div className="flex flex-wrap gap-3">
        {posts.map((p) => (
          <a
            key={p.href}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-inter text-sm font-bold bg-neutral-900 text-white px-5 py-2.5 hover:bg-gaude-orange transition-colors"
          >
            {p.label} ↗
          </a>
        ))}
      </div>
    </DetailShell>
  );
}
