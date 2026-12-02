/**
 * "Projects & Achievements" content (the projects students ship in Catalyst).
 * Maintained centrally and shared by every masterclass page. Content and
 * images match the Catalyst engagement dashboard.
 */

export type Project = { title: string; description: string; image: string };

const IMG = "https://engagement-session-for-catalyst.vercel.app/images/projects";

export const projectsInfo = {
  heading: { lead: "Projects &", brand: "Achievements" },
  /** Renders as: before + "100+ projects" (red, counts up) + after */
  intro: {
    before: "What you'll build along the way: ship ",
    after: " across full-stack, systems and AI over the 2 years. Real products, not classroom assignments.",
  },
  projects: [
    {
      title: "Enterprise Integration Hub & Data Orchestration Platform",
      description: "Connect enterprise systems and automate data flow and synchronization.",
      image: `${IMG}/integration-hub.jpg`,
    },
    {
      title: "Linux Security Audit & Monitoring Suite (LSAMS)",
      description:
        "Audit Linux systems for security risks and continuously monitor critical system activities and configurations.",
      image: `${IMG}/lsams.jpg`,
    },
    {
      title: "Food Delivery App",
      description:
        "Build a responsive food-delivery homepage with restaurant/food sections, navigation, cards, and modern Tailwind CSS styling.",
      image: `${IMG}/food-delivery.jpg`,
    },
    {
      title: "Personal Portfolio Page",
      description: "Build a personal portfolio website showcasing your profile, skills, projects, and contact information.",
      image: `${IMG}/portfolio.jpg`,
    },
    {
      title: "CodeTutor AI – Coding Problem Assistant",
      description:
        "Create an AI-powered coding practice platform where users solve problems, get hints from an AI tutor, and earn badges and streaks.",
      image: `${IMG}/codetutor.jpg`,
    },
    {
      title: "Git-Lytics – AI Code Review & Analytics Platform",
      description:
        "Connect to GitHub/GitLab, analyze pull requests with AI, track repository metrics and code-quality analytics.",
      image: `${IMG}/git-lytics.jpg`,
    },
    {
      title: "Real-Time Bidding & Auction Platform",
      description: "A live auction system with real-time bids, using Redis for caching, sessions and instant updates.",
      image: `${IMG}/bidding.jpg`,
    },
    {
      title: "AI-Powered Learning Path Generator",
      description: "An AI learning assistant that creates personalized roadmaps with courses, exercises and next steps.",
      image: `${IMG}/learning-path.jpg`,
    },
    {
      title: "Multi-Tenant SaaS Platform & Cloud-Native GitOps Management System",
      description: "Manage customers on a secure cloud platform with automated GitOps deployments.",
      image: `${IMG}/saas-gitops.jpg`,
    },
    {
      title: "Real-Time Predictive Operations Intelligence Platform",
      description: "Analyze live operational data to predict issues, detect anomalies and enable proactive decisions.",
      image: `${IMG}/predictive-ops.jpg`,
    },
    {
      title: "Enterprise Business Performance & Decision Intelligence Platform",
      description: "Unify business data into real-time insights and decision-ready analytics.",
      image: `${IMG}/decision-intel.jpg`,
    },
    {
      title: "Autonomous Research Assistant",
      description: "An AI agent that plans, searches, verifies and compiles multi-source research into cited reports.",
      image: `${IMG}/research-agent.jpg`,
    },
    {
      title: "Multi-Agent Customer Support System",
      description: "Specialized AI agents that triage, resolve and escalate customer queries with quality supervision.",
      image: `${IMG}/support-agents.jpg`,
    },
    {
      title: "AI Product Manager Agent",
      description: "An autonomous agent that turns a raw product idea into a PRD, UI mockups, user stories and a pitch deck.",
      image: `${IMG}/pm-agent.jpg`,
    },
    {
      title: "Domain-Specific RAG Chatbot with Fine-Tuning",
      description: "A fine-tuned, retrieval-augmented chatbot with accurate, hallucination-controlled answers for a domain.",
      image: `${IMG}/rag-chatbot.jpg`,
    },
  ] satisfies Project[] as Project[],
};
