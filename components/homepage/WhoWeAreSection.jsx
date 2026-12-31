import Image from "next/image";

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
    <section id="about" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-elevated">
          <Image
            src="/images/team-collaboration.avif"
            alt="Lumora Ventures team collaboration"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            About Us
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            3+ years of building technology that works
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Lumora Ventures is a Sri Lankan technology company with a UK office.
            We build custom software, mobile apps, industrial automation and
            AI/ML solutions that improve efficiency and drive growth.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {pillars.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-blue-600 pt-4">
                <h3 className="mb-2 font-bold text-slate-900">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
