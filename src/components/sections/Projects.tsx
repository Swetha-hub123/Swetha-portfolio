import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative border-t border-line bg-ink-2/40 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          index="04"
          label="Projects"
          title={
            <>
              Selected <span className="italic text-mute">work</span>
              <span className="text-accent">.</span>
            </>
          }
          intro="Personal projects where I've designed and built applications end to end."
        />

        <ol className="space-y-8 md:space-y-10">
          {projects.map((project, i) => {
            const flipped = i % 2 === 1;
            return (
              <Reveal as="li" key={project.id}>
                <article
                  aria-labelledby={`${project.id}-title`}
                  className="group grid overflow-hidden rounded-[2rem] border border-line bg-ink transition-colors duration-500 hover:border-line-2 lg:grid-cols-2"
                >
                  <div
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden border-line bg-ink-3 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[28rem]",
                      flipped ? "border-b lg:order-2 lg:border-b-0 lg:border-l" : "border-b lg:border-b-0 lg:border-r",
                    )}
                  >
                    <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
                    <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                      <ProjectVisual type={project.visual} />
                    </div>
                    <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-ink/70 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-paper backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      id={`${project.id}-title`}
                      className="mt-4 font-display text-4xl font-semibold leading-none tracking-[-0.03em] md:text-5xl"
                    >
                      {project.name}
                    </h3>
                    <p className="mt-6 leading-relaxed text-paper/90 text-pretty md:text-lg">
                      {project.description}
                    </p>
                    {project.details && (
                      <p className="mt-4 text-sm leading-relaxed text-mute text-pretty md:text-base">
                        {project.details}
                      </p>
                    )}

                    {project.tags.length > 0 && (
                      <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-line-2 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-mute"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto flex flex-wrap gap-3 pt-10">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name} source code on GitHub`}
                        className="group/btn inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent hover:text-white"
                      >
                        <GithubIcon className="size-4" />
                        View on GitHub
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" aria-hidden />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open the live demo of ${project.name}`}
                          className="inline-flex h-11 items-center gap-2 rounded-full border border-line-2 px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent hover:text-white"
                        >
                          <ExternalLink className="size-4" aria-hidden />
                          Live demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-14 flex justify-center">
          <a
            href="https://github.com/Swetha-hub123?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b border-line-2 pb-1 text-mute transition-colors hover:border-accent hover:text-paper"
          >
            More on GitHub
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
