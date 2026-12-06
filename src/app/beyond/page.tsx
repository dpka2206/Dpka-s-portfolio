"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const gistCards = [
  {
    href: "/beyond/hackathons",
    index: "01",
    title: "Summits & Hackathons",
    gist: "Mumbai Tech Week, AI Impact Summit and the OpenAI Buildathon. ISMIGS and WeA, built under pressure.",
    image: "/images/hackathons/summit-pitch.jpg",
    alt: "Deepika pitching on stage at the summit and buildathon",
    bg: "bg-gaude-orange",
    rotate: "rotate-[-2deg]",
    delay: "0ms",
  },
  {
    href: "/beyond/editco",
    index: "02",
    title: "Building Editco Media",
    gist: "Websites, apps and automation for real clients. Plus BuildTrack, the product national newspapers wrote about.",
    image: "/images/editco-team.jpg",
    alt: "Deepika with the Editco Media team",
    bg: "bg-gaude-purple",
    rotate: "rotate-[1deg]",
    delay: "100ms",
  },
  {
    href: "/beyond/experience",
    index: "03",
    title: "Production Experience",
    gist: "Backend intern at NxtWave. Real production code, real users, real deadlines.",
    image: "/images/production-experience.jpg",
    alt: "Deepika working on a laptop during a production session",
    bg: "bg-[#36df93]",
    rotate: "rotate-[-1deg]",
    delay: "200ms",
  },
  {
    href: "/beyond/club",
    index: "04",
    title: "GenAI Club",
    gist: "President. Leading the club, its events and its community — content, workshops and hackathons that actually reached people.",
    image: "/images/hackathons/linkedin-mtw.jpg",
    alt: "Deepika at Mumbai Tech Week with the GenAI Club",
    bg: "bg-gaude-pink",
    rotate: "rotate-[2deg]",
    delay: "300ms",
  },
];

export default function BeyondPage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [scrambleText, setScrambleText] = useState("BEYOND");
  const origText = "BEYOND";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  const scrambleIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [visibleItems, setVisibleItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(Boolean(target.closest("a") || target.closest("button")));
    };
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseover", handleMouseOver);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".animate-slam").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      observer.disconnect();
    };
  }, []);

  const handleScrambleStart = () => {
    if (scrambleIntervalRef.current) clearInterval(scrambleIntervalRef.current);
    let iter = 0;
    scrambleIntervalRef.current = setInterval(() => {
      setScrambleText(
        origText
          .split("")
          .map((letter, index) => {
            if (index < iter) return origText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (iter >= origText.length) clearInterval(scrambleIntervalRef.current as NodeJS.Timeout);
      iter += 1 / 3;
    }, 40);
  };

  const getSlamClass = (id: string, initRotate: string) => {
    const isVisible = visibleItems[id];
    return `animate-slam transition-all duration-[800ms] ease-[cubic-bezier(0.1,1,0.2,1)] ${
      isVisible
        ? "opacity-100 translate-y-0 rotate-0"
        : `opacity-0 translate-y-24 pointer-events-none ${initRotate}`
    }`;
  };

  return (
    <main className="bg-gaude-black min-h-[100svh] w-full text-white relative overflow-x-hidden font-inter selection:bg-white selection:text-gaude-black pb-24">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[99999] mix-blend-difference hidden md:flex items-center justify-center transition-transform duration-75 ease-out"
        style={{ transform: `translate(${mousePos.x - 16}px, ${mousePos.y - 16}px)` }}
      >
        <div className={`bg-white rounded-full transition-all duration-300 ${isHovering ? "w-10 h-10 opacity-70" : "w-4 h-4 opacity-100"}`} />
      </div>

      <div className="w-full border-b-4 border-white/10 px-6 md:px-12 py-4 flex justify-between items-center bg-gaude-black/80 backdrop-blur-lg sticky top-0 z-50">
        <Link href="/" className="font-archivo text-xs md:text-sm uppercase font-black tracking-[0.2em] text-white/50 hover:text-white transition-colors">
          ← Back to main
        </Link>
        <div className="font-syne font-black text-xl md:text-2xl tracking-tighter">Dpka.</div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16 md:py-20 relative z-10 w-full">
        <div className="mb-14 border-b-4 border-white/20 pb-10">
          <h1
            onMouseEnter={handleScrambleStart}
            className="font-archivo text-6xl md:text-[7rem] font-black uppercase tracking-tighter leading-[0.8] cursor-crosshair inline-block"
          >
            {scrambleText}
            <br />
            <span className="text-gaude-black" style={{ WebkitTextStroke: "2px white" }}>
              THE GIST.
            </span>
          </h1>
          <p className="font-syne text-lg md:text-xl text-white/70 max-w-xl font-bold mt-6 leading-relaxed">
            Three stories, kept short. Open any one for the full case study and pictures.
          </p>
        </div>

        <div className="flex flex-col gap-10 md:gap-14">
          {gistCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              id={`gist-${card.index}`}
              style={{ transitionDelay: card.delay }}
              className={`${card.bg} ${card.rotate} block border-4 border-white shadow-[8px_8px_0_0_#ffffff] hover:-translate-y-2 hover:-translate-x-1 hover:shadow-[16px_16px_0_0_#ffffff] hover:rotate-0 group ${getSlamClass(`gist-${card.index}`, card.rotate)}`}
            >
              <div className="grid sm:grid-cols-[260px_1fr]">
                <div className="relative h-48 sm:h-full min-h-48 border-b-4 sm:border-b-0 sm:border-r-4 border-gaude-black overflow-hidden">
                  <Image src={card.image} alt={card.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="260px" />
                </div>
                <div className="p-6 md:p-8 relative">
                  <span className="absolute top-4 right-6 font-archivo text-6xl text-gaude-black/10 select-none">{card.index}</span>
                  <h2 className="font-archivo text-3xl md:text-4xl font-black uppercase text-gaude-black leading-[0.9] pr-14">{card.title}</h2>
                  <p className="font-inter text-base font-bold text-gaude-black/75 leading-relaxed mt-3 max-w-lg">{card.gist}</p>
                  <span className="inline-block mt-5 bg-gaude-black text-white font-archivo text-xs font-black uppercase px-4 py-2 border-2 border-white group-hover:bg-white group-hover:text-gaude-black transition-colors">
                    Read case study →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 overflow-hidden border-y-4 border-white/20 py-3" aria-hidden>
          <div className="flex whitespace-nowrap animate-marquee gap-10 font-archivo text-sm uppercase tracking-[0.25em] text-white/60 w-max">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>Building ✦ Shipping ✦ Learning ✦</span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
