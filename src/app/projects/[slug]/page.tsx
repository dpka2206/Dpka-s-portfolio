import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/data/content";
import { DetailShell, Section, TagRow } from "@/components/DetailShell";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <DetailShell
      backHref="/beyond"
      backLabel="All work"
      eyebrow={project.kind}
      title={project.title}
      meta={`${project.org} · Case study`}
      image={project.image}
      imageAlt={project.imageAlt}
    >
      <p className="text-lg text-neutral-900 font-medium leading-8">{project.gist}</p>

      <Section title="The problem">
        <p>{project.problem}</p>
      </Section>

      <Section title="What I built">
        <ul className="list-disc pl-5 space-y-2">
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title="Stack">
        <TagRow tags={project.stack} />
      </Section>

      <Section title="Result">
        <p>{project.result}</p>
      </Section>

      {project.gallery ? (
        <Section title="Pictures">
          <div className="grid sm:grid-cols-2 gap-4">
            {project.gallery.map((g) => (
              <figure key={g.src} className="border border-neutral-200 bg-white p-2">
                <Image src={g.src} alt={g.alt} width={900} height={650} className="w-full h-auto" />
                <figcaption className="font-inter text-xs text-neutral-500 px-1 py-2">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-2">
        {project.github ? (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="font-inter text-sm font-bold bg-neutral-900 text-white px-5 py-2.5 hover:bg-gaude-orange transition-colors">
            GitHub ↗
          </a>
        ) : null}
        {project.live ? (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="font-inter text-sm font-bold border border-neutral-900 px-5 py-2.5 hover:bg-neutral-900 hover:text-white transition-colors">
            Live site ↗
          </a>
        ) : null}
      </div>
    </DetailShell>
  );
}
