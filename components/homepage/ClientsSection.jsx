import Image from "next/image";
import { customers } from "@/app/data/company";
import SectionHeader from "./SectionHeader";

function LogoCard({ name, logo, dark }) {
  return (
    <div className="flex h-full w-44 flex-col rounded-2xl border border-slate-200 bg-white p-4 sm:w-52">
      <div
        className={`relative h-24 overflow-hidden rounded-lg ${dark ? "bg-black" : "bg-white"}`}
      >
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          sizes="200px"
          className="object-contain p-2"
        />
      </div>
      <p className="mt-3 text-center text-sm font-medium leading-snug text-slate-700">
        {name}
      </p>
    </div>
  );
}

export default function ClientsSection() {
  return (
    <section id="customers" className="scroll-mt-20 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Customers"
          title="Trusted by growing businesses"
          description="We are proud to work with local and international customers."
        />
        {/* The second copy makes the loop seamless and is hidden from screen readers. */}
        <div className="marquee overflow-hidden">
          <div className="marquee-track flex w-max">
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
                className={`flex gap-4 pr-4 ${duplicate ? "marquee-copy" : ""}`}
              >
                {customers.map((customer) => (
                  <li key={customer.name}>
                    <LogoCard {...customer} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
