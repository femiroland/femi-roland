import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";

export const DATA = {
  name: "Femi Roland",
  initials: "FR",
  url: "https://femiroland.vercel.app",
  location: "Lagos, Nigeria",
  locationLink: "https://www.google.com/maps/place/Lagos",

  description:
    "Software Developer building products, engineering digital experiences and turning ambitious ideas into working software.",

  summary: `
I'm Femi Roland, a software developer passionate about building useful products and solving problems through technology.

My work sits at the intersection of software engineering, product development and entrepreneurship. I enjoy taking ideas from concept to implementation, building intuitive interfaces, developing application functionality and bringing products to life.

I've worked on independent products across different areas of technology, including developer infrastructure, fintech, digital platforms and web applications.

Beyond writing code, I'm interested in product architecture, business strategy, emerging technologies and the process of building sustainable technology companies.

I'm currently building and exploring new ideas through [EXOPIC](https://exopic.vercel.app), while continuing to develop products and improve my engineering capabilities.

I believe good software should do more than look impressive. It should solve real problems, create value and make people's lives easier.
`,

  avatarUrl: "/me.png",

  skills: [
    { name: "JavaScript" },
    { name: "TypeScript", icon: Typescript },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Node.js", icon: Nodejs },
    { name: "Tailwind CSS" },
    { name: "HTML & CSS" },
    { name: "Git" },
    { name: "GitHub" },
    { name: "REST APIs" },
    { name: "Frontend Engineering" },
    { name: "Backend Development" },
    { name: "Product Development" },
    { name: "Web Applications" },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],

  contact: {
    email: "",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/femiroland",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/femiroland",
        icon: Icons.linkedin,
        navbar: true,
      },

      X: {
        name: "X",
        url: "https://x.com/thefemiroland",
        icon: Icons.x,
        navbar: true,
      },

      email: {
        name: "Send Email",
        url: "https://linkedin.com/in/femiroland",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [] as {
  company: string;
  href: string;
  badges: string[];
  location: string;
  title: string;
  logoUrl: string;
  start: string;
  end: string;
  description: string;
}[],

  education: [],

  projects: [
    {
      title: "DevWorth",
      href: "https://devworth.vercel.app",
      dates: "Independent Product",
      active: true,
      description:
        "A developer valuation and recognition platform built around the idea that developers should have a way to understand, communicate and showcase their professional value. Know your worth. Show your work.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Product Development",
      ],
      links: [
        {
          type: "Website",
          href: "https://devworth.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/femiroland/DevWorth",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/images/devworth.png",
      video: "",
    },

    {
      title: "Data for Startups",
      href: "https://dataforstartups.io",
      dates: "Web Development Project",
      active: true,
      description:
        "A web experience designed and developed for Data for Startups. Built with a focus on delivering a polished digital experience and presenting the product professionally.",
      technologies: [
        "Web Development",
        "Frontend Engineering",
        "UI Development",
      ],
      links: [
        {
          type: "Website",
          href: "https://dataforstartups.io",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/images/data-for-startups.png",
      video: "",
    },

    {
      title: "EXOPIC",
      href: "https://exopic.vercel.app",
      dates: "Technology Company",
      active: true,
      description:
        "A technology venture exploring software engineering, fintech, artificial intelligence, advanced computing and digital infrastructure. Built around a vision of developing technology products and delivering innovative digital solutions.",
      technologies: [
        "Technology",
        "Software Engineering",
        "Product Development",
        "Digital Infrastructure",
      ],
      links: [
        {
          type: "Website",
          href: "https://exopic.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/images/exopic.png",
      video: "",
    },
  ],

  hackathons: [] as {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  links: {
    title: string;
    href: string;
    icon: React.ReactNode;
  }[];
}[],
};
