import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Ready to transform your business?
        </h2>
        <p className="mt-4 text-lg text-slate-300">
          Let&apos;s discuss how technology can drive your growth.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-blue-500"
        >
          Schedule a Consultation
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
