/**
 * Fold 3 "What is uGSOT Catalyst?" content.
 *
 * Maintained centrally (per the PRD) and shared by every masterclass page, so
 * Marketing does not re-enter it for each new session. Layout and copy follow
 * the Figma frame "Catalyst / 1961:2277"; illustrations live in
 * /public/catalyst (exported from Figma) except the learning-routine diagram,
 * which comes from sot.upgrad.com/catalyst.
 */

export type BenefitKey = "hackathon" | "classes" | "internship" | "github" | "ai" | "projectbuilder";
export type BenefitTone = "pink" | "cream" | "blue" | "dark" | "mint" | "lavender";

export type BenefitImage = { src: string; alt: string; width: number; height: number };

export type Benefit = {
  /** Identifies the card's illustration placement (see AboutCatalyst.tsx). */
  key: BenefitKey;
  headline: string;
  /** Optional red word before the value box, e.g. "Win." */
  valueLead?: string;
  /** Value shown in the red box, e.g. "₹1 Cr". Numbers in it count up on scroll. */
  value: string;
  description: string;
  /** Part of the description shown in red, e.g. "6 months." */
  highlight?: string;
  tone: BenefitTone;
  image: BenefitImage;
  /** Wide cards take 2 of the 4 columns on desktop. */
  size?: "wide";
};

/**
 * Bento order (4 columns on desktop):
 *   [   ₹1 Cr (wide)   ][ 350+ ][ Top 20% ]
 *   [ GitHub ][ AI ][ ProjectBuilder (wide) ]
 */
export const catalystInfo = {
  heading: { lead: "What is", brand: "uGSOT Catalyst?" },
  intro: {
    before: "uGSOT Catalyst is an online ",
    highlight: "2-year technology accelerator",
    after:
      " built to run alongside your college journey, giving you the skills, platforms, projects, mentorship and opportunities to become a stronger software engineer.",
    /** Closing line, shown on its own line under the intro. */
    note: "This masterclass is being organised as part of uGSOT Catalyst.",
  },
  benefits: [
    {
      key: "hackathon",
      headline: "Build. Compete.",
      valueLead: "Win.",
      value: "₹1 Cr",
      description:
        "Put your engineering skills to the test through hackathons and coding competitions held every 6 months. Build real solutions, compete with top talent, and win exciting rewards.",
      highlight: "6 months.",
      tone: "pink",
      size: "wide",
      image: { src: "/catalyst/trophy.png", alt: "₹1 crore hackathon trophy", width: 459, height: 450 },
    },
    {
      key: "classes",
      headline: "Live classes",
      value: "350+",
      description: "Instructor-led sessions with regular revision, doubt clearing and biweekly assessments.",
      tone: "blue",
      image: {
        src: "https://sot.upgrad.com/catalyst/assets/learning-routine/learning-routine.png",
        alt: "Your learning routine: live classes, doubt clearing, weekly tests and revision classes",
        width: 559,
        height: 371,
      },
    },
    {
      key: "internship",
      headline: "Guaranteed paid internships",
      value: "Top 20%",
      description:
        "Top performers are guaranteed paid internships, plus mentorship, career prep and 6 months of free Internshala Pro.",
      tone: "cream",
      image: { src: "/catalyst/paid-internship.png", alt: "Paid internship pass", width: 1536, height: 1024 },
    },
    {
      key: "github",
      headline: "GitHub & GSoC",
      value: "Open Source",
      description: "Contribute to real codebases, work with maintainers and aim for Google Summer of Code.",
      tone: "mint",
      image: {
        src: "/catalyst/github-contributions.png",
        alt: "GitHub with a contributions graph",
        width: 1536,
        height: 1024,
      },
    },
    {
      key: "ai",
      headline: "Skills for the future",
      value: "AI + GenAI",
      description: "Generative AI, AI APIs, AI agents and AI engineering to build intelligent applications.",
      tone: "lavender",
      image: { src: "/catalyst/ai.png", alt: "AI", width: 340, height: 270 },
    },
    {
      key: "projectbuilder",
      headline: "ProjectBuilder Pro",
      value: "FREE",
      description:
        "Build real projects across full-stack, AI, cloud and software engineering, and graduate with a portfolio that shows what you can build.",
      tone: "dark",
      size: "wide",
      image: {
        src: "/catalyst/projectbuilder-dashboard.png",
        alt: "ProjectBuilder Pro dashboard",
        width: 749,
        height: 524,
      },
    },
  ] satisfies Benefit[] as Benefit[],
  /** Fixed registration prerequisite copy under the final CTA. */
  ctaNote: "This free masterclass is hosted on uGSOT Catalyst. Sign up to access the session.",
  exploreUrl: "https://sot.upgrad.com/catalyst",
};
