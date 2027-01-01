import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Spotlight from "./Spotlight";

const words = ["Software", "and", "automation", "that", "moves", "your", "business"];

export default function HeroSection() {
  return (
    <Spotlight
      as="section"
      id="home"
      color="rgba(34, 211, 238, 0.14)"
      size={520}
      className="flex min-h-svh items-center overflow-hidden bg-slate-950 pt-20"
    >
      <Image
        src="/images/hero-tech-team.avif"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover opacity-30"
      />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-slate-950 via-slate-950/85 to-blue-950/40" />

      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          {words.map((word, i) => (
            <span key={word}>
              <span className="hero-rise" style={{ animationDelay: `${i * 70}ms` }}>
                {word}
              </span>{" "}
            </span>
          ))}
          <span
            className="hero-rise hero-gradient"
            style={{ animationDelay: `${words.length * 70}ms` }}
          >
            forward
          </span>
        </h1>
        <div
          className="hero-rise mt-10 flex! flex-col gap-4 sm:flex-row"
          style={{ animationDelay: "650ms" }}
        >
          <a
            href="#contact"
            className="group/cta inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Start a Project
            <ArrowRight className="h-5 w-5 transition-transform group-hover/cta:translate-x-1" />
          </a>
          <a
            href="#products"
            className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Explore Our Products
          </a>
        </div>
      </div>
    </Spotlight>
  );
}
