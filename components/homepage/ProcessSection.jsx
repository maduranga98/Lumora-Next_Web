"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Search, PenTool, Code, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader";

const steps = [
  { icon: Search, title: "Discover", text: "We learn your goals, users and current workflow before writing code." },
  { icon: PenTool, title: "Design", text: "We plan the architecture and interface, and agree on scope with you." },
  { icon: Code, title: "Build", text: "We develop in short cycles and show you working progress." },
  { icon: Rocket, title: "Launch & Support", text: "We deploy, train your team and keep improving after go-live." },
];

const last = steps.length - 1;

export default function ProcessSection() {
  const listRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [scrolledTo, setScrolledTo] = useState(0);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 55%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setScrolledTo(Math.floor(progress * last + 0.05));
  });

  const active = reduceMotion ? last : scrolledTo;

  return (
    <section id="process" className="scroll-mt-20 bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader eyebrow="How We Work" title="From idea to launch" />
        <ol ref={listRef} className="grid gap-10 lg:grid-cols-4 lg:gap-8">
          {steps.map(({ icon: Icon, title, text }, i) => {
            const reached = i <= active;
            return (
              <li key={title} className="group relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
                {i < last && (
                  <span
                    aria-hidden="true"
                    className="absolute left-6 top-12 h-[calc(100%-0.5rem)] w-0.5 bg-slate-200 lg:left-1/2 lg:top-6 lg:h-0.5 lg:w-[calc(100%+2rem)]"
                  >
                    <span
                      className={`block h-full w-full origin-top-left bg-blue-600 transition-transform duration-700 ease-out ${
                        i < active ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100"
                      }`}
                    />
                  </span>
                )}
                <span
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 group-hover:scale-110 ${
                    reached
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {i === active && !reduceMotion && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-full border-2 border-blue-400"
                    />
                  )}
                  <Icon className="h-5 w-5" />
                </span>
                <div
                  className={`transition-all duration-500 ${
                    reached ? "translate-y-0 opacity-100" : "translate-y-2 opacity-50"
                  }`}
                >
                  <h3 className="mb-2 text-lg font-bold text-slate-900 lg:mt-5">{title}</h3>
                  <p className="leading-relaxed text-slate-600">{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
