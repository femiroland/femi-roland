import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers3,
  Lightbulb,
  Code2,
  Target,
  Rocket,
  Globe,
} from "lucide-react";

const projects = {
  devworth: {
    name: "DevWorth",
    category: "Developer Infrastructure",
    tagline: "Know your worth. Show your work.",
    description:
      "A global developer valuation and recognition platform.",
    overview:
      "DevWorth explores a different way of representing developer value through public technical contributions and a shareable valuation experience.",
    story:
      "Software developers contribute to the technology ecosystem in countless ways. Their work can be visible through open-source contributions, repositories and the products they build. DevWorth was conceived around the idea that developers should have a way to showcase this work and communicate their professional value.",
    vision:
      "The long-term ambition is to make developer recognition more accessible through a simple, shareable platform that gives every developer a DevWorth.",
    features: [
      "Shareable developer valuation cards",
      "Developer recognition and presentation",
      "Public developer profile evaluation",
      "Contribution-based valuation concepts",
      "A simple experience without mandatory user accounts",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    role: "Product conception, software development and product design.",
    website: "https://devworth.vercel.app",
    github: "https://github.com/femiroland/DevWorth",
  },

  exopic: {
    name: "EXOPIC",
    category: "Technology Venture",
    tagline: "Building technology beyond the ordinary.",
    description:
      "An emerging technology company exploring software, fintech and digital infrastructure.",
    overview:
      "EXOPIC is a technology venture established around the ambition of building useful software products and delivering innovative digital solutions.",
    story:
      "The idea behind EXOPIC is to create a technology vehicle capable of exploring opportunities across multiple areas of the digital economy. Rather than limiting its interests to one product category, the venture explores software engineering, financial technology, artificial intelligence and digital infrastructure.",
    vision:
      "To develop technology products, solve meaningful problems and participate in building the next generation of digital infrastructure.",
    features: [
      "Software product development",
      "Technology and product exploration",
      "Fintech opportunities",
      "Digital infrastructure initiatives",
      "Technology-focused business development",
    ],
    technologies: [
      "Software Engineering",
      "Product Development",
      "Digital Infrastructure",
      "Fintech",
    ],
    role: "Founder and software developer.",
    website: "https://exopic.vercel.app",
    github: null,
  },

  "data-for-startups": {
    name: "Data for Startups",
    category: "Web Development",
    tagline: "Digital experiences for the startup ecosystem.",
    description:
      "A web development project built for Data for Startups.",
    overview:
      "Data for Startups is a digital project for which I developed a web experience.",
    story:
      "The project represents my work developing digital experiences for products and organisations. It is part of my broader interest in building useful web applications and translating product requirements into functional interfaces.",
    vision:
      "Delivering a polished digital experience that communicates the product and provides visitors with an accessible way to explore its offering.",
    features: [
      "Custom web experience",
      "Responsive interface development",
      "Digital product presentation",
      "Web implementation",
    ],
    technologies: [
      "Web Development",
      "Frontend Engineering",
      "UI Development",
    ],
    role: "Software developer and website builder.",
    website: "https://dataforstartups.io",
    github: null,
  },
};

type ProjectSlug = keyof typeof projects;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as ProjectSlug];

  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} | Femi Roland`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as ProjectSlug];

  if (!project) notFound();

  return (
    <main className="flex flex-col gap-12 pb-12">

      <Link
        href="/#projects"
        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground w-fit"
      >
        <ArrowLeft className="size-4" />
        Back to projects
      </Link>

      {/* HERO */}

      <section className="flex flex-col gap-6">

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Layers3 className="size-4" />
          {project.category.toUpperCase()}
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
          {project.name}
        </h1>

        <h2 className="text-xl sm:text-2xl text-muted-foreground font-medium">
          {project.tagline}
        </h2>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">

          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-4 py-2.5 text-xs font-medium"
          >
            Visit live project
            <ArrowUpRight className="size-4" />
          </a>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium hover:bg-muted"
            >
              <Github className="size-4" />
              Source code
            </a>
          )}

        </div>

      </section>


      {/* PROJECT OVERVIEW */}

      <section className="border rounded-2xl p-6 sm:p-8 flex flex-col gap-4">

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Globe className="size-4" />
          PROJECT OVERVIEW
        </div>

        <p className="text-base leading-relaxed">
          {project.overview}
        </p>

      </section>


      {/* BACKGROUND */}

      <section className="flex flex-col gap-4">

        <div className="flex items-center gap-2">
          <Lightbulb className="size-4" />
          <h2 className="text-xl font-bold">The idea behind it</h2>
        </div>

        <p className="text-sm text-muted-foreground leading-8">
          {project.story}
        </p>

      </section>


      {/* FEATURES */}

      <section className="flex flex-col gap-5">

        <div className="flex items-center gap-2">
          <Target className="size-4" />
          <h2 className="text-xl font-bold">What it brings together</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

          {project.features.map((feature, index) => (
            <div
              key={feature}
              className="border rounded-xl p-4 flex gap-3 items-start"
            >
              <span className="text-xs font-mono text-muted-foreground">
                0{index + 1}
              </span>

              <p className="text-sm">{feature}</p>
            </div>
          ))}

        </div>

      </section>


      {/* VISION */}

      <section className="border rounded-2xl p-6 sm:p-8 flex flex-col gap-4">

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Rocket className="size-4" />
          THE BIGGER PICTURE
        </div>

        <p className="text-base sm:text-lg leading-relaxed font-medium">
          {project.vision}
        </p>

      </section>


      {/* ROLE */}

      <section className="flex flex-col gap-4">

        <div className="flex items-center gap-2">
          <Code2 className="size-4" />
          <h2 className="text-xl font-bold">My involvement</h2>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {project.role}
        </p>

      </section>


      {/* TECHNOLOGIES */}

      <section className="flex flex-col gap-4">

        <h2 className="text-xl font-bold">Technologies & disciplines</h2>

        <div className="flex flex-wrap gap-2">

          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border rounded-lg px-3 py-2 text-xs text-muted-foreground"
            >
              {technology}
            </span>
          ))}

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="border-t pt-8 flex flex-col gap-4">

        <h2 className="text-2xl font-bold">
          Interested in what I build?
        </h2>

        <p className="text-sm text-muted-foreground">
          Explore more of my work or get in touch to discuss a project.
        </p>

        <div className="flex flex-wrap gap-4">

          <Link
            href="/#projects"
            className="text-sm font-medium flex items-center gap-2 hover:underline"
          >
            More projects
            <ArrowUpRight className="size-4" />
          </Link>

          <Link
            href="/#contact"
            className="text-sm font-medium flex items-center gap-2 hover:underline"
          >
            Contact me
            <ExternalLink className="size-4" />
          </Link>

        </div>

      </section>

    </main>
  );
}
