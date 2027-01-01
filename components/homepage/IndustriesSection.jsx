import {
  Dumbbell,
  Factory,
  HeartPulse,
  ShoppingBag,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";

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
    <section id="industries" className="scroll-mt-20 bg-white py-14">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-500">
          Industries we serve
        </h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {industries.map(({ icon: Icon, name }) => (
            <li
              key={name}
              className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700"
            >
              <Icon className="h-4 w-4 shrink-0 text-blue-600" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
