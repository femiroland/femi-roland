/* eslint-disable @next/next/no-img-element */

import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import ProjectsSection from "@/components/section/projects-section";
import ContactSection from "@/components/section/contact-section";
import Markdown from "react-markdown";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Rocket,
  Lightbulb,
  Globe2,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
  BriefcaseBusiness,
  Cpu,
  Blocks,
} from "lucide-react";

const DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col gap-20">

      {/* HERO */}

      <section id="hero" className="pt-8">
        <div className="flex flex-col gap-8">

          <BlurFade delay={DELAY}>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              OPEN TO OPPORTUNITIES
            </div>
          </BlurFade>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-8">

            <div className="flex flex-col gap-5 flex-1">

              <BlurFadeText
                delay={DELAY * 2}
                className="text-4xl sm:text-5xl font-bold tracking-tighter"
                yOffset={8}
                text="Hey, I'm Femi Roland."
              />

              <BlurFade delay={DELAY * 3}>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  Software Developer.
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-3 max-w-xl">
                  I build software products, engineer digital experiences
                  and turn ambitious ideas into working technology.
                  Interested in the intersection of engineering,
                  entrepreneurship and innovation.
                </p>
              </BlurFade>

              <BlurFade delay={DELAY * 4}>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-3.5" />
                    Lagos, Nigeria
                  </span>

                  <span>·</span>

                  <span>Independent Developer</span>
                </div>
              </BlurFade>

              <BlurFade delay={DELAY * 5}>
                <div className="flex flex-wrap gap-2 pt-2">

                  <Link
                    href="https://github.com/femiroland"
                    target="_blank"
                    className="flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-xs font-medium hover:opacity-80 transition"
                  >
                    <Github className="size-4" />
                    GitHub
                    <ArrowUpRight className="size-3" />
                  </Link>

                  <Link
                    href="https://linkedin.com/in/femiroland"
                    target="_blank"
                    className="flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium hover:bg-muted transition"
                  >
                    <Linkedin className="size-4" />
                    LinkedIn
                  </Link>

                  <Link
                    href="https://x.com/thefemiroland"
                    target="_blank"
                    className="rounded-lg border px-4 py-2 text-xs font-medium hover:bg-muted transition"
                  >
                    Follow on X ↗
                  </Link>

                </div>
              </BlurFade>

            </div>

            <BlurFade delay={DELAY * 2}>
              <Avatar className="size-24 sm:size-32 border shadow-lg ring-4 ring-muted">
                <AvatarImage src={DATA.avatarUrl} alt={DATA.name} />
                <AvatarFallback>FR</AvatarFallback>
              </Avatar>
            </BlurFade>

          </div>
        </div>
      </section>


      {/* ABOUT */}

      <section id="about" className="flex flex-col gap-6">

        <BlurFade delay={DELAY * 6}>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-muted p-2">
              <Lightbulb className="size-4" />
            </span>
            <h2 className="text-xl font-bold">A little about me</h2>
          </div>
        </BlurFade>

        <BlurFade delay={DELAY * 7}>
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed dark:prose-invert">
            <Markdown>{DATA.summary}</Markdown>
          </div>
        </BlurFade>

        <BlurFade delay={DELAY * 8}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {[
              {
                icon: Code2,
                title: "Software Engineering",
                description:
                  "Building functional, scalable and intuitive software experiences.",
              },
              {
                icon: Rocket,
                title: "Product Development",
                description:
                  "Turning concepts and ideas into real, usable digital products.",
              },
              {
                icon: Layers3,
                title: "Technical Exploration",
                description:
                  "Exploring modern technologies, architectures and engineering approaches.",
              },
              {
                icon: Globe2,
                title: "Entrepreneurship",
                description:
                  "Building technology ventures and exploring opportunities to create value.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border p-4 flex flex-col gap-3 hover:bg-muted/40 transition"
              >
                <item.icon className="size-5 text-muted-foreground" />
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </BlurFade>

      </section>


      {/* PROJECTS */}

      <section id="projects">
        <BlurFade delay={DELAY * 9}>
          <ProjectsSection />
        </BlurFade>
      </section>


      {/* ENGINEERING */}

      <section id="engineering" className="flex flex-col gap-6">

        <BlurFade delay={DELAY * 12}>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-muted p-2">
              <Terminal className="size-4" />
            </span>
            <h2 className="text-xl font-bold">Technical expertise</h2>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            Technologies, tools and engineering disciplines I work with
            while designing and developing software products.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

          {[
            {
              title: "Frontend Engineering",
              description:
                "Building responsive interfaces, interactive experiences and modern web applications.",
              tags: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
            },
            {
              title: "Backend Development",
              description:
                "Application logic, server-side functionality, integrations and API development.",
              tags: ["Node.js", "REST APIs", "Database Integration"],
            },
            {
              title: "Development Tools",
              description:
                "Development workflows, version control and deployment infrastructure.",
              tags: ["Git", "GitHub", "Vercel"],
            },
            {
              title: "Product Engineering",
              description:
                "Taking digital products from early concepts through implementation and deployment.",
              tags: ["Product Development", "UI Engineering", "Deployment"],
            },
          ].map((item) => (
            <BlurFade key={item.title} delay={DELAY * 13}>
              <div className="border rounded-xl p-4 h-full flex flex-col gap-3">
                <h3 className="font-semibold text-sm">{item.title}</h3>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] border rounded-md px-2 py-1 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}

        </div>

      </section>


      {/* WORKING PHILOSOPHY */}

      <section id="philosophy" className="flex flex-col gap-5">

        <BlurFade delay={DELAY * 14}>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-muted p-2">
              <Cpu className="size-4" />
            </span>
            <h2 className="text-xl font-bold">How I approach building</h2>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            My approach to software development goes beyond getting
            something to work. I care about the entire experience,
            from the initial idea to the final implementation.
          </p>
        </BlurFade>

        <div className="space-y-5">

          {[
            {
              number: "01",
              title: "Understand the problem",
              description:
                "Every good product begins with understanding what needs to be solved and who needs the solution.",
            },
            {
              number: "02",
              title: "Think about the product",
              description:
                "Consider usability, functionality, performance and the experience of the people using the software.",
            },
            {
              number: "03",
              title: "Engineer the solution",
              description:
                "Translate requirements into practical implementations using appropriate technologies and engineering decisions.",
            },
            {
              number: "04",
              title: "Ship and improve",
              description:
                "Deploy working products, learn from real usage and continuously improve the experience.",
            },
          ].map((item) => (
            <BlurFade key={item.number} delay={DELAY * 15}>
              <div className="flex gap-4">
                <span className="text-xs font-mono text-muted-foreground pt-1">
                  {item.number}
                </span>

                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </BlurFade>
          ))}

        </div>

      </section>


      {/* CURRENT INTERESTS */}

      <section id="interests" className="flex flex-col gap-5">

        <BlurFade delay={DELAY * 16}>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-muted p-2">
              <Sparkles className="size-4" />
            </span>
            <h2 className="text-xl font-bold">Currently exploring</h2>
          </div>

          <p className="text-sm text-muted-foreground">
            Areas of technology and product development that continue
            to interest me.
          </p>
        </BlurFade>

        <BlurFade delay={DELAY * 17}>
          <div className="flex flex-wrap gap-2">

            {[
              "Artificial Intelligence",
              "Fintech",
              "Developer Infrastructure",
              "Digital Payments",
              "Software Architecture",
              "SaaS Products",
              "Product Strategy",
              "Emerging Technologies",
              "Digital Infrastructure",
            ].map((interest) => (
              <span
                key={interest}
                className="rounded-lg border px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition"
              >
                {interest}
              </span>
            ))}

          </div>
        </BlurFade>

      </section>


      {/* EXOPIC */}

      <section id="exopic">

        <BlurFade delay={DELAY * 18}>
          <div className="relative overflow-hidden rounded-xl border p-6 sm:p-8">

            <div className="relative z-10 flex flex-col gap-4">

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Blocks className="size-4" />
                TECHNOLOGY VENTURE
              </div>

              <h2 className="text-2xl font-bold tracking-tight">
                Building beyond the code.
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                Through EXOPIC, I'm exploring the intersection of
                software engineering, fintech, artificial intelligence
                and digital infrastructure. The ambition is to build
                useful technology products and deliver innovative
                digital solutions.
              </p>

              <Link
                href="https://exopic.vercel.app"
                target="_blank"
                className="flex items-center gap-2 text-sm font-semibold w-fit hover:underline"
              >
                Explore EXOPIC
                <ArrowUpRight className="size-4" />
              </Link>

            </div>

          </div>
        </BlurFade>

      </section>


      {/* CONTACT */}

      <section id="contact">
        <BlurFade delay={DELAY * 19}>
          <ContactSection />
        </BlurFade>
      </section>


      {/* FOOTER */}

      <footer className="border-t pt-6 pb-4 flex flex-col sm:flex-row gap-3 justify-between text-xs text-muted-foreground">

        <span>
          © {new Date().getFullYear()} Femi Roland.
        </span>

        <span className="flex items-center gap-1.5">
          Designed with intention.
          <BriefcaseBusiness className="size-3" />
        </span>

        <Link
          href="https://github.com/femiroland"
          target="_blank"
          className="flex items-center gap-1 hover:text-foreground transition"
        >
          <Github className="size-3" />
          femiroland
          <ArrowUpRight className="size-3" />
        </Link>

      </footer>

    </main>
  );
}
