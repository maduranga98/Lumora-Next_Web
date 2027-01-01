import Image from "next/image";
import { customers } from "@/app/data/company";

function Logo({ name, logo, dark }) {
  return (
    <div
      title={name}
      className={`relative h-16 w-32 overflow-hidden rounded-lg opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 ${
        dark ? "bg-black" : "bg-white"
      }`}
    >
      <Image src={logo} alt={`${name} logo`} fill sizes="128px" className="object-contain p-1" />
    </div>
  );
}

export default function ClientsSection() {
  return (
    <section id="customers" className="scroll-mt-20 border-b border-slate-100 bg-white py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="mb-6 text-center text-sm font-medium text-slate-500">
          Trusted by growing businesses
        </h2>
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
                    <Logo {...customer} />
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
