import { RevealMotion } from "@/components/motion/RevealMotion";
import { CtaButton } from "@/components/ui/CtaButton";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { projectsInfo } from "@/data/projects";

/**
 * "Projects & Achievements". Cards follow the Catalyst engagement dashboard:
 *
 *   Projects & Achievements           (centered, like "What is uGSOT Catalyst?")
 *   What you'll build along the way: 100+ projects …
 *   [card][card][card][card]   (swipe or use the arrows below)
 *            ‹  ›
 *
 * Closes the page with the final Register now CTA.
 */
export function ProjectsShowcase() {
  const p = projectsInfo;

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper">
      <RevealMotion className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        {/* Heading: centered, same treatment as "What is uGSOT Catalyst?" */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="projects-title"
            className="font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[56px]"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-reveal-mask className="block">
                {p.heading.lead} <span className="text-brand">{p.heading.brand}</span>
              </span>
            </span>
          </h2>
          <p data-reveal className="mt-5 text-base leading-relaxed tracking-[-0.01em] text-ink/60 sm:text-lg sm:leading-[30px]">
            {p.intro.before}
            <span className="font-semibold text-brand">
              <span data-count-to="100">100</span>+ projects
            </span>
            {p.intro.after}
          </p>
        </div>

        {/* Card row with prev / next arrows */}
        <div data-reveal className="mt-10 lg:mt-12">
          <ProjectCarousel projects={p.projects} />
        </div>

        {/* Final CTA for the page */}
        <div data-reveal className="mt-10 flex flex-col items-center text-center lg:mt-12">
          <CtaButton href="#register" variant="dark" size="lg" data-track="cta_click_projects">
            Register now
          </CtaButton>
        </div>
      </RevealMotion>
    </section>
  );
}
