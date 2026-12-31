import SectionHeader from "./SectionHeader";

const steps = [
  { title: "Discover", text: "We learn your goals, users and current workflow before writing code." },
  { title: "Design", text: "We plan the architecture and interface, and agree on scope with you." },
  { title: "Build", text: "We develop in short cycles and show you working progress." },
  { title: "Launch & Support", text: "We deploy, train your team and keep improving after go-live." },
];

export default function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Work"
          title="From idea to launch"
          description="A clear path, so you always know what happens next."
        />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="border-t-2 border-slate-200 pt-6">
              <span className="text-sm font-bold text-blue-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2 mt-2 text-lg font-bold text-slate-900">{title}</h3>
              <p className="leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
