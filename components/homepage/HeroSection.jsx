import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { stats } from "@/app/data/company";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col overflow-hidden bg-slate-950 pt-20"
    >
      <Image
        src="/images/hero-tech-team.avif"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-blue-950/40" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-16 lg:px-8">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="mb-6 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-cyan-300">
            3+ Years of Excellence
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Software and automation that moves your business{" "}
            <span className="text-cyan-400">forward</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Lumora Ventures builds web and mobile applications, AI solutions and
            industrial automation for customers in Sri Lanka and overseas.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Start a Project
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Our Products
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/5 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-6 py-8 lg:grid-cols-4 lg:px-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end px-2 text-center">
              <dt className="mt-1 text-sm text-slate-400">{label}</dt>
              <dd className="text-2xl font-bold text-white md:text-3xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
