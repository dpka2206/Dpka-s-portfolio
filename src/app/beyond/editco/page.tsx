import Image from "next/image";
import Link from "next/link";
import { articles, projects } from "@/data/content";
import { DetailShell, Section } from "@/components/DetailShell";

const gallery = [
  { src: "/images/projects/agency1.jpg", alt: "Agency ERP dashboard — business and revenue view", caption: "Agency ERP — business and revenue dashboard" },
  { src: "/images/projects/spark1.jpg", alt: "Spark analytics — creator profile rankings", caption: "Spark — creator analytics and UGC rankings" },
  { src: "/images/editco-team.jpg", alt: "Deepika with the Editco Media team", caption: "The Editco Media team" },
  { src: "/images/press/press-city.jpg", alt: "BuildTrack team with Sid's Farm and NIAT leaders at TakeOver 2026", caption: "BuildTrack team at TakeOver 2026" },
];

export default function EditcoPage() {
  return (
    <DetailShell
      backHref="/beyond"
      backLabel="Beyond"
      eyebrow="Beyond · 02"
      title="Building Editco Media"
      meta="Co-founder · Websites, apps and automation systems for real clients"
      image="/images/editco-team.jpg"
      imageAlt="Deepika with the Editco Media team"
    >
      <p className="text-lg text-neutral-900 font-medium leading-8">
        Most brands fail because they lack systems, not effort. Editco Media builds the
        systems: automation, clean websites and cross-platform apps that help businesses
        streamline and grow.
      </p>

      <Section title="What I do">
        <p>
          I work across the technical side — designing interfaces, setting up workflows,
          and building mobile and web apps with Flutter and React Native. It is about
          connecting with what users need and delivering solutions built for real people,
          while also managing clients and making things work in the real world.
        </p>
      </Section>

      <Section title="Work">
        <div className="grid sm:grid-cols-2 gap-4">
          {gallery.map((g) => (
            <figure key={g.src} className="border border-neutral-200 bg-white p-2">
              <Image src={g.src} alt={g.alt} width={900} height={600} className="w-full h-auto" />
              <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4">
          Client case studies:{" "}
          <Link href="/projects/buildtrack" className="font-bold underline underline-offset-4 hover:text-gaude-orange">BuildTrack</Link>,{" "}
          <Link href="/projects/hazel-india" className="font-bold underline underline-offset-4 hover:text-gaude-orange">Hazel India</Link> and{" "}
          <Link href="/projects/dentin-oral-experts" className="font-bold underline underline-offset-4 hover:text-gaude-orange">Dentin Oral Experts</Link>.
        </p>
      </Section>

      <Section title="Projects">
        <p className="mb-4">Every Editco project lives here. Open one for the full case study.</p>
        <div className="grid gap-5">
          {projects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group grid sm:grid-cols-[220px_1fr] bg-white border border-neutral-200 hover:border-neutral-900 transition-colors">
              <span className="relative block h-44 sm:h-full min-h-44">
                <Image src={p.image} alt={p.imageAlt} fill className="object-cover" sizes="220px" />
              </span>
              <span className="p-5">
                <span className="font-inter text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500 block">{p.kind}</span>
                <span className="font-archivo text-2xl block mt-1 group-hover:text-gaude-orange transition-colors">{p.title}</span>
                <span className="font-inter text-sm text-neutral-600 leading-6 block mt-2">{p.gist}</span>
                <span className="font-inter text-sm font-bold underline underline-offset-4 block mt-3">Case study →</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Featured in">
        <p>
          BuildTrack — our AI-powered construction cost intelligence platform — took 1st
          place at NIAT TakeOver 2026 under BRAVE, won praise from the Mivi and Sid&apos;s
          Farm founders, and earned an international industry trip. These publications
          covered the story:
        </p>
        <figure className="border border-neutral-200 bg-white p-2 mt-4">
          <Image src="/images/press/sakshi.png" alt="Sakshi newspaper clipping of the NIAT TakeOver 2026 award ceremony" width={700} height={800} className="w-full h-auto" />
          <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">Sakshi newspaper clipping — NIAT TakeOver 2026 award ceremony</figcaption>
        </figure>
        <div className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
          {articles.map((a) => (
            <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className="block py-4 hover:bg-white px-2 -mx-2 transition-colors">
              <span className="font-inter text-xs font-bold uppercase tracking-wider text-gaude-orange">
                {a.outlet} · {a.date}
              </span>
              <span className="block font-syne font-bold text-neutral-900 mt-1">{a.title}</span>
              <span className="font-inter text-sm font-bold underline underline-offset-4">Read article ↗</span>
            </a>
          ))}
        </div>
        <p className="mt-5 font-syne font-bold text-neutral-900">
          The goal was never just to build something. It was to solve a real problem well
          enough that people outside the room started paying attention.
        </p>
      </Section>

      <a
        href="https://editcomedia.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block font-inter text-sm font-bold bg-neutral-900 text-white px-6 py-3 hover:bg-gaude-orange transition-colors"
      >
        Visit editcomedia.com ↗
      </a>
    </DetailShell>
  );
}
