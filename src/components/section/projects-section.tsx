import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers3,
  Rocket,
} from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

const projectDetails: Record<
  string,
  { category: string; highlight: string }
> = {
  DevWorth: {
    category: "DEVELOPER INFRASTRUCTURE",
    highlight:
      "Exploring how developer contributions and public technical work can be represented through a shareable valuation and recognition system.",
  },
  "Data for Startups": {
    category: "WEB DEVELOPMENT",
    highlight:
      "A digital experience developed for a startup-focused platform.",
  },
  EXOPIC: {
    category: "TECHNOLOGY VENTURE",
    highlight:
      "A technology venture exploring software engineering, fintech and emerging digital infrastructure.",
  },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="flex flex-col gap-10">

      {/* HEADER */}

      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="flex flex-col gap-4">

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Layers3 className="size-4" />
            SELECTED WORK & PROJECTS
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Things I've built.
          </h2>

          <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
            A collection of software products, experiments and digital
            experiences I've worked on. Each project represents an
            opportunity to explore ideas, solve problems and put
            technology into practice.
          </p>

        </div>
      </BlurFade>


      {/* FEATURED PROJECTS */}

      <div className="flex flex-col gap-5">

        <div className="flex items-center gap-2">
          <Rocket className="size-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold">Featured projects</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-fr">

          {DATA.projects.map((project, id) => {
            const details = projectDetails[project.title];

            return (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * (id + 2)}
                className="h-full"
              >

                <div className="h-full flex flex-col gap-4">

                  <ProjectCard
                    href={project.href}
                    title={project.title}
                    description={project.description}
                    dates={project.dates}
                    tags={project.technologies}
                    image={project.image}
                    video={project.video}
                    links={project.links}
                  />

                  {details && (
                    <div className="px-1 flex flex-col gap-2">

                      <span className="text-[10px] tracking-widest font-semibold text-muted-foreground">
                        {details.category}
                      </span>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {details.highlight}
                      </p>

                      <Link
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-medium w-fit hover:underline"
                      >
                        Explore project
                        <ArrowUpRight className="size-3" />
                      </Link>

                    </div>
                  )}

                </div>

              </BlurFade>
            );
          })}

        </div>

      </div>


      {/* DEVELOPMENT PHILOSOPHY */}

      <BlurFade delay={BLUR_FADE_DELAY * 8}>
        <div className="rounded-xl border p-5 sm:p-7 flex flex-col gap-4">

          <div className="flex items-center gap-2">
            <Code2 className="size-4 text-muted-foreground" />
            <span className="text-xs font-semibold tracking-wide">
              BEHIND THE BUILDS
            </span>
          </div>

          <h3 className="text-xl font-bold tracking-tight">
            More than just writing code.
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            I enjoy the entire process of bringing software products
            to life: understanding problems, exploring solutions,
            designing experiences, engineering functionality and
            shipping products that people can actually use.
          </p>

          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            My projects span different areas of technology, and each
            one gives me an opportunity to learn, experiment and
            develop a better understanding of what makes software
            useful.
          </p>

          <Link
            href="https://github.com/femiroland"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-semibold w-fit hover:underline"
          >
            Explore my GitHub
            <ExternalLink className="size-3" />
          </Link>

        </div>
      </BlurFade>

    </section>
  );
}
