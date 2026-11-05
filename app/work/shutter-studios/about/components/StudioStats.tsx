import Stagger, { StaggerItem } from "@/app/components/motion/Stagger";
import { DIST, STAGGER } from "@/app/components/motion/tokens";

const stats = [
  { value: "120+", label: "Weddings shot" },
  { value: "14", label: "Nigerian states" },
  { value: "6 yrs", label: "In practice" },
  { value: "3", label: "Team members" },
];

export default function StudioStats() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 border-t border-[var(--color-cream)]/10">
      <div className="max-w-7xl mx-auto">
        <Stagger
          stagger={STAGGER.loose}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat) => (
            <StaggerItem key={stat.label} y={DIST.md}>
              <p className="font-serif text-4xl md:text-6xl text-[var(--color-cream)] mb-2">
                {stat.value}
              </p>
              <p className="font-mono text-xs text-[var(--color-muted)]">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
