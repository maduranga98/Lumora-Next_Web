import {
  Dumbbell,
  Factory,
  HeartPulse,
  ShoppingBag,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

const industries = [
  { icon: Dumbbell, name: "Fitness & Wellness" },
  { icon: Factory, name: "Manufacturing & Automation" },
  { icon: HeartPulse, name: "Healthcare & Corporate" },
  { icon: ShoppingBag, name: "Retail & Distribution" },
  { icon: UtensilsCrossed, name: "Food & Hospitality" },
  { icon: Sparkles, name: "Beauty & Personal Care" },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="scroll-mt-20 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries"
          title="Industries we serve"
          description="Tailored solutions for the challenges of each sector."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ icon: Icon, name }) => (
            <li
              key={name}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5"
            >
              <Icon className="h-6 w-6 shrink-0 text-blue-600" />
              <span className="font-semibold text-slate-800">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
