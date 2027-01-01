const pillars = [
  {
    title: "Our Vision",
    text: "To be the leading technology partner that takes businesses from traditional operations to digital excellence.",
  },
  {
    title: "Our Mission",
    text: "To deliver software, automation and AI systems that solve real problems, drive measurable results and support sustainable growth.",
  },
];

export default function WhoWeAreSection() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-slate-100 bg-white py-14">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
          About Us
        </h2>
        <p className="leading-relaxed text-slate-600">
          3+ years of building custom software, mobile apps, industrial
          automation and AI solutions.
        </p>
        <div className="mt-6 divide-y divide-slate-100 text-left">
          {pillars.map(({ title, text }) => (
            <details key={title} className="group py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-800 [&::-webkit-details-marker]:hidden">
                {title}
                <span
                  aria-hidden="true"
                  className="text-xl text-blue-600 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
