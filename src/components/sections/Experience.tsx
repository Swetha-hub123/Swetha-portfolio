"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, CalendarDays, CheckCircle2, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative border-t border-line bg-ink-2/40 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="experience-title"
          index="02"
          label="Experience"
          title={
            <>
              Where I&apos;ve <span className="italic text-mute">built</span> things
              <span className="text-accent">.</span>
            </>
          }
          intro="Hands-on backend engineering with real product teams — across a multiplayer game and a Java microservices platform."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Company card */}
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <article className="relative overflow-hidden rounded-3xl border border-line bg-ink p-7 md:p-8">
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(240_16_2/0.25),transparent)]"
                />
                <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {experience.type}
                </p>
                <h3 className="relative mt-4 font-display text-5xl font-bold tracking-[-0.04em]">
                  {experience.company}
                </h3>
                <p className="relative mt-3 text-lg text-paper">{experience.role}</p>
                <ul className="relative mt-6 space-y-2.5 text-sm text-mute">
                  <li className="flex items-center gap-2.5 text-paper">
                    <CalendarDays className="size-4 text-accent" aria-hidden />
                    {experience.period}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MapPin className="size-4 text-mute-2" aria-hidden />
                    {experience.location}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Briefcase className="size-4 text-mute-2" aria-hidden />
                    Teams: {experience.tracks.map((t) => t.team).join(" & ")}
                  </li>
                </ul>
                <div className="relative mt-8 border-t border-line pt-6">
                  <p className="text-sm leading-relaxed text-mute">
                    Collaborated with engineering teams on technical designs, backend features, code
                    reviews, testing and debugging.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Timeline */}
          <ol ref={timelineRef} className="relative lg:col-span-8">
            <span aria-hidden className="absolute left-[11px] top-2 bottom-2 w-px bg-line-2 md:left-[15px]" />
            <motion.span
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-accent md:left-[15px]"
            />

            {experience.tracks.map((track, i) => (
              <li key={track.team} className="relative pb-16 pl-12 last:pb-0 md:pl-16">
                <span
                  aria-hidden
                  className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-accent/60 bg-ink md:size-8"
                >
                  <span className="size-2 rounded-full bg-accent md:size-2.5" />
                </span>

                <Reveal>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute-2">
                    Team {String(i + 1).padStart(2, "0")}
                    <span className="text-accent"> · </span>
                    {experience.period}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    {track.team}
                  </h3>
                  <p className="mt-1 text-mute">{track.summary}</p>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="mt-6 rounded-2xl border border-line bg-ink p-6 transition-colors duration-500 hover:border-line-2 md:p-7">
                    <ul className="space-y-3.5">
                      {track.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-paper/90">
                          <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5" aria-label={`${track.team} tech stack`}>
                      {track.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line-2 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-mute transition-colors duration-300 hover:border-accent/60 hover:text-paper"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
