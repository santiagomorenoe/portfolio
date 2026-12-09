import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import GCP from "@/components/ui/svgs/gcp";
import AWS from "@/components/ui/svgs/aws";
import Javascript from "@/components/ui/svgs/javascript";
import Redis from "@/components/ui/svgs/redis";

import type { ReactNode } from "react";

type HackathonLink = {
  href: string;
  icon: ReactNode;
  title: string;
};

export const DATA = {
  name: "Santiago Moreno Estrada.",
  initials: "SM",
  url: "https://dillion.io",
  location: "CDMX, Mexico",
  locationLink: "https://www.google.com/maps/place/cdmx",
  description:
    "Software Engineer & AI Engineer. I love building things and helping people to build technology solutions.",
  summary:
    "I build and scale [SaaS (web & mobile) apps, agentic & RAG AI systems]() built for high-growth environments. My track record includes [leading small, goal-oriented teams of engineers](), [scaling a multi-tenant platform to 90+ clients](), and [delivering mobile experiences for 189K+ monthly active users](). I thrive on turning messy business requirements into scalable architecture, mentoring engineers from zero to one, and competing in hackathons like [NASA Space Apps]() (delivering 97% ML model accuracy).",

  avatarUrl: "/meee.jpg",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    { name: "Postgres", icon: Postgresql },
    { name: "JavaScript", icon: Javascript },
    { name: "Redis", icon: Redis },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Java", icon: Java },
    { name: "Amazon Web Services (AWS)", icon: AWS },
    { name: "Google Cloud Platform (GCP)", icon: GCP },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "morenoestradasantiago@gmail.com",
    tel: "+525585073745",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/santiagomorenoe",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/santimdev/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "",
        icon: Icons.x,

        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:morenoestradasantiago@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Lattiz.app",
      href: "https://lattiz.app",
      badges: [],
      location: "Remote - Mexico City, Mexico",
      title: "Software & AI Engineer",
      logoUrl: "/lattiz.svg",
      start: "Jun 2026",
      end: "Nov 2026",
      description:
        "Built and launched a website-as-a-service platform automating websites for 40 small and medium-sized businesses, and deployed four accessible, responsive React 18+ and TypeScript frontend apps on Vercel. Developed REST APIs with Node.js, Express, and TypeScript, integrating Cloudinary, Cloudflare, Stripe, GA4, JWT, OAuth 2.0, and PostgreSQL; began migrating APIs to Go with Gin and GORM. Set up GitHub Actions CI/CD and Docker-based delivery on Google Cloud, and deployed LangChain/Vercel AI customer-support agents using RAG, embeddings, Pinecone, and LLM evaluations on Google Cloud.",
    },
    {
      company: "Vánume, S. de R.L. de C.V.",
      badges: [],
      href: "https://vanume.com",
      location: "Hybrid - Cuauhtémoc, Mexico City",
      title: "Software Engineer - Technical Lead",
      logoUrl: "/vanume.jpeg",
      start: "March 2026",
      end: "June 2026",
      description:
        "Led a 3-developer team, reviewing 20–25 pull requests weekly and supporting Scrum planning and retrospectives; used Claude agentic workflows to accelerate development. Set standards and reusable components for React/TypeScript web and React Native iOS/Android apps, with loading, validation, and error states. Built secure Node.js/Express/TypeScript REST APIs with Docker, MongoDB/Mongoose, and JWT authentication.",
    },
    {
      company: "LKMX Software Development",
      badges: [],
      location: "Remote - Ensenada, BC / Mexico City",
      title: "Software Engineer",
      logoUrl: "/lkmx.jpeg",
      start: "Dec 2025",
      end: "Feb 2026",
      description:
        "Built and released an iOS/Android React Native app serving 189K+ users, with modular TypeScript architecture, Redux Toolkit, Hooks, and REST API integrations. Added 150+ automated Jest unit tests with QA for critical flows, reducing production incidents by 35% within a Scrum workflow.",
    },
    {
      company: "Kiüve Agency",
      href: "https://kiuve.com",
      badges: [],
      location: "Remote - Querétaro / Mexico City",
      title: "Software Engineer",
      logoUrl: "/kiuve.jpeg",
      start: "Feb 2024",
      end: "Dec 2025",
      description:
        "Built a B2B SaaS platform serving 90 clients that automated on-demand web services using Node.js, Express, TypeScript, and Docker, deployed on AWS ECS/Fargate, S3, and CloudWatch. Delivered 85 React 18+/TypeScript apps on Vercel using reusable component libraries and Figma designs, reducing project time by 45%. Developed documented REST APIs with integrations, business logic, Stripe payments, and MongoDB.",
    },
  ],
  education: [
    {
      school: "Hybridge Education",
      href: "https://hybridge.education/ingenieria-en-inteligencia-artificial",
      degree: "Bachelor of Science in AI Engineering (9.6/10 GPA)",
      logoUrl: "/hy.png",
      start: "2025",
      end: "2028",
    },
    {
      school: "Instituto Politécnico Nacional",
      href: "https://www.ipn.mx/oferta-educativa/educaci%C3%B3n-medio-superior/ver-carrera.html?lg=es&id=3",
      degree: "Technical High School Diploma in Computer Systems",
      logoUrl: "/ipn.jpg",
      start: "2021",
      end: "2024",
    }
  ],
  projects: [
    {
      title: "Lattiz.app",
      href: "https://lattiz.app/",
      dates: "",
      active: true,
      description:
        "I developed a website-as-a-service platform that automates websites for small and medium-sized businesses incluiding. The platform allows users to create and manage their own websites with ease, providing a user-friendly interface and customizable templates.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Vite",
        "React.js",
        "TailwindCSS",
        "Node.js",
        "Express",
        "Go",
        "Gin",
        "PostgreSQL",
        "Docker",
        "Cloudflare",
        "Stripe",
        "Redis", ,
        "Google Cloud Platform",
        "Vercel"
      ],
      links: [
        {
          type: "Website",
          href: "https://lattiz.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/projects/lattiz.mp4",
    },
    {
      title: "Macbook PRO M3 3D Website",
      href: "https://macbook-animated-website-santimoren.vercel.app/",
      dates: "",
      active: true,
      description:
        "I developed a 3D website for the Macbook PRO M4. The website is fully responsive and has a 3D model of the Macbook that can be rotated and zoomed in/out, and has the same animations and transitions as the original website.",
      technologies: [
        "JavaScript (ES6+)",
        "Vite",
        "React.js",
        "TailwindCSS",
        "Three.js",
        "React Fiber",
        "GSAP",
      ],
      links: [
        {
          type: "Website",
          href: "https://macbook-animated-website-santimoren.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/projects/macpro.mp4",
    },
    {
      title: "MoodMeter | Computer Vision Mood Detection",
      href: "https://macbook-animated-website-santimoren.vercel.app/",
      dates: "",
      active: true,
      description:
        "I developed a computer vision mood detection system that uses a webcam to detect the user's mood based on their facial expressions. The system uses a pre-trained model to classify the user's mood into one of several categories, such as happy, sad, angry, or neutral. The system then displays the detected mood on the screen in real-time.",
      technologies: [
        "Python",
        "DeepFace",
        "TensorFlow",
        "FastAPI",
        "Keras",
        "OpenCV (CV2)",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/santiagomorenoe/AI-powered-facial-expression-decoder",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/projects/moodmeter.mp4",
    },
    {
      title: "Dental Clinic Mobile App",
      href: "https://lattiz.app/",
      dates: "",
      active: true,
      description:
        "I developed a dental clinic mobile app that allows patients to book appointments, view their medical history, and communicate with their dentists. The app is available for both iOS and Android devices and has a native, user-friendly interface. The app also includes push notifications, live activities, an AI agent for customer support and a CMS to manage the apps's content.",
      technologies: [
        "React Native",
        "TypeScript",
        "Sanity CMS",
        "NativeWindCSS",
        "SwiftUI",
        "Node.js",
        "Express",
        "Jetpack Compose"
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/lattiz/demo-dental-mobile-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/dentapp.jpg",
      video: "",
    },
    {
      title: "Apple iPhone 3D Website",
      href: "https://iphonewebsite-clone.netlify.app/",
      dates: "",
      active: true,
      description:
        "I recreated the Apple iPhone identical website. The website is fully responsive and has a 3D model of the iPhone that can be rotated and zoomed in/out, and has the same animations and transitions as the original website.",
      technologies: [
        "Next.js",
        "TypeScript",
        "GSAP",
        "React.js",
        "TailwindCSS"
      ],
      links: [
        {
          type: "Website",
          href: "https://iphonewebsite-clone.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/iphone.webp",
      video: "",
    },
    {
      title: "Dental Bueno Website",
      href: "https://dental-bueno.mx/en",
      dates: "",
      active: true,
      description:
        "I developed a website for a dental clinic chain with +60k patients. The website is fully responsive and has a modern desing with soft animations. Supports multiple languages and has a contact form that sends WhatsApp messages to the clinic.",
      technologies: [
        "Next.js",
        "TypeScript",
        "React.js",
        "Framer Motion",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://dental-bueno.mx/en",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/dental.avif",
      video: "",
    },
    {
      title: "Component Library with Telemetry & Dashboard",
      href: "https://llm.report",
      dates: "",
      active: true,
      description:
        "I developed a component library with telemetry and a dashboard to monitor the usage of the components (renders, clicks, hovers at real time), providing insights into user behavior and component performance for A/B testing purposes.",
      technologies: [
        "Next.js",
        "React.js",
        "TypeScript",
        "MongoDB",
        "Node.js",
        "Express",
        "JWT",
        "TailwindCSS"
      ],
      links: [
        {
          type: "Website",
          href: "https://component-library-technical-test.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/santiagomorenoe/component-library-technical-test",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/systemdesing.webp",
      video: "",
    },
    {
      title: "AI Translater",
      href: "https://automatic.chat",
      dates: "April 2023 - March 2024",
      active: true,
      description:
        "Developed an AI-powered translation tool that can translate text in real-time, supporting multiple languages and providing accurate translations and save them for future use.",
      technologies: [
        "Next.js",
        "JavaScript (ES6+)",
        "Gemini API",
        "React.js",
        "Node.js",
        "Clerk Auth",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://syntora-translate-ai.vercel.app/translate",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/translate.webp",
      video:
        "",
    },
  ],
  hackathons: [
    {
      title: "Nasa Space Apps",
      dates: "Oct 3th - 4th , 2025",
      location: "UDEM, Nuevo León, México",
      description:
        "• Led a AstroHackers team to develop a machine learning model (Python, Scikit-learn, XGBoost) capable of classifying exoplanets using data from NASA Kepler, K2, and TESS missions, achieving 97% accuracy • Architected a full-stack interactive web application with Next.js, React.js, TypeScript, and TailwindCSS, integrating a Flask API for real-time predictions.",
      image:
        "/sapps.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [] as HackathonLink[],
    }
  ],
} as const;
