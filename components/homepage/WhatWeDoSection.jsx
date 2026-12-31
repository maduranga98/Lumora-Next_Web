import { Code, Smartphone, Brain, Cog } from "lucide-react";
import SectionHeader from "./SectionHeader";

const services = [
  {
    icon: Code,
    title: "Software Development",
    text: "Web platforms and business management systems built around how you work.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    text: "Fast, reliable Android and iOS apps for your customers and your team.",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    text: "Computer vision, prediction and intelligent automation for real problems.",
  },
  {
    icon: Cog,
    title: "Industrial Automation",
    text: "Control systems, IoT and maintenance solutions for factories and plants.",
  },
];

export default function WhatWeDoSection() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="What we do"
          description="From concept to deployment across four core areas."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="card-hover rounded-2xl border border-slate-200 p-7"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
              <p className="leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
