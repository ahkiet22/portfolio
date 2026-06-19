import { experiences } from "@/constants/portfolio";

export function ExperiencesSection() {
  return (
    <section
      className="px-margin-mobile py-section-gap md:px-margin-desktop"
      data-home-reveal
      id="experience"
    >
      <h2
        className="mb-12 font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg"
        data-home-reveal-child
      >
        Work Experiences
      </h2>

      <div className="border-t border-primary" data-home-reveal-child>
        {experiences.map((experience) => (
          <div
            className="flex flex-col items-start justify-between border-b border-primary px-4 py-8 transition-colors hover:bg-surface-container-low md:flex-row md:items-center"
            key={`${experience.company}-${experience.role}`}
          >
            <div className="mb-4 md:mb-0">
              <h3 className="font-body-lg text-body-lg font-bold">
                {experience.company}
              </h3>
              <p className="font-label-mono text-label-mono text-surface-tint">
                {experience.role}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 font-label-mono text-label-mono text-surface-tint">
              <span>{experience.period}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
