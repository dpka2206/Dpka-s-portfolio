import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

export function DetailShell({
  backHref,
  backLabel,
  eyebrow,
  title,
  meta,
  image,
  imageAlt,
  children,
}: {
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  meta: string;
  image?: string;
  imageAlt?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fafaf7] text-neutral-900">
      <header className="border-b border-neutral-200 bg-[#fafaf7]">
        <div className="mx-auto max-w-3xl px-5 h-14 flex items-center justify-between">
          <Link href="/" className="font-archivo tracking-tight">
            DPKA<span className="text-gaude-orange">.</span>
          </Link>
          <Link href={backHref} className="font-inter text-sm font-semibold hover:text-gaude-orange">
            ← {backLabel}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-10 md:py-14">
        <p className="font-inter text-xs font-bold uppercase tracking-[0.2em] text-gaude-orange">{eyebrow}</p>
        <h1 className="font-archivo text-3xl md:text-5xl uppercase tracking-tight leading-[0.95] mt-3">{title}</h1>
        <p className="font-inter text-sm text-neutral-500 mt-3">{meta}</p>
        {image ? (
          <figure className="mt-8 border border-neutral-200 bg-white p-2">
            <Image src={image} alt={imageAlt ?? title} width={1200} height={750} className="w-full h-auto" priority />
          </figure>
        ) : null}
        <div className="mt-8 space-y-8 font-inter text-neutral-700 leading-7">{children}</div>
      </main>
      <footer className="border-t border-neutral-200">
        <div className="mx-auto max-w-3xl px-5 py-6 flex flex-wrap gap-4 justify-between font-inter text-sm text-neutral-500">
          <span>Deepika Mundla · © 2026</span>
          <span className="flex gap-5">
            <Link href="/beyond" className="hover:text-gaude-orange">Beyond</Link>
            <Link href="/#projects" className="hover:text-gaude-orange">Projects</Link>
            <Link href="/#contact" className="hover:text-gaude-orange">Contact</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-archivo text-xl uppercase tracking-tight text-neutral-900 mb-3">{title}</h2>
      {children}
    </section>
  );
}

export function TagRow({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <span key={t} className="font-inter text-xs font-semibold border border-neutral-300 bg-white px-3 py-1">
          {t}
        </span>
      ))}
    </div>
  );
}
