/**
 * Shared site content: FAQs and footer. Maintained centrally and used on every
 * masterclass page. Design and the Catalyst answers follow sot.upgrad.com/catalyst.
 */
import type { Masterclass } from "@/data/masterclass";
import { formatDateIST, formatTimeIST } from "@/lib/datetime";

export type Faq = { q: string; a: string };

/** Masterclass-specific questions (from the PRD's registration rules), shown first. */
export function masterclassFaqs(mc: Masterclass): Faq[] {
  return [
    {
      q: "Is this masterclass really free?",
      a: "Yes. The masterclass is free to attend. You only need to sign up for uGSOT Catalyst with your mobile number, an OTP and your name.",
    },
    {
      q: "Why do I need to sign up for uGSOT Catalyst?",
      a: "The masterclass is hosted on uGSOT Catalyst. Signing up creates your Catalyst account, and that's where you'll join the live session.",
    },
    {
      q: "I already have a Catalyst account. Do I need to register again?",
      a: "No. If your Catalyst profile is complete, you're automatically registered for this masterclass. If it's incomplete, you'll be asked to finish it, without repeating the OTP or re-entering your details.",
    },
    {
      q: "When do registrations close?",
      a: `Registrations close on ${formatDateIST(mc.registrationCloseAt)} at ${formatTimeIST(mc.registrationCloseAt)} IST.`,
    },
  ];
}

/** Programme questions, as answered on sot.upgrad.com/catalyst. */
export const catalystFaqs: Faq[] = [
  {
    q: "Is uGSOT Catalyst the online version of upGrad School of Technology?",
    a: "No. uGSOT Catalyst is a separate 2-year technology accelerator for students who are already enrolled in a college or university.",
  },
  {
    q: "Do I leave my current college?",
    a: "No. Catalyst runs alongside your existing B.Tech / B.E. / BCA / B.Sc. program. You stay enrolled where you are and keep attending your own classes and exams — Catalyst is a parallel technology ecosystem, not a transfer.",
  },
  {
    q: "Is Catalyst a degree?",
    a: "No. Catalyst is a 2-year technology accelerator, not a degree programme. Your degree comes from your college; Catalyst builds the technical profile that sits alongside it.",
  },
  {
    q: "How many hours a week does Catalyst need?",
    a: "Plan for roughly 8 to 10 hours a week. Catalyst is built to run on top of a full college timetable, so the work is spread across the week rather than concentrated into fixed daily hours.",
  },
  {
    q: "Is it live or recorded?",
    a: "Both. Live sessions and mentor time are scheduled through the week, and the learning material and project work in ProjectBuilder Pro stay available on demand so you can fit them around your college schedule.",
  },
  {
    q: "Is an internship guaranteed?",
    a: "Yes. But only to the top 20% students who are judged basis their performance.",
  },
  {
    q: "Is placement guaranteed?",
    a: "No. Catalyst is not a placement programme and does not promise a job. It exists to make you the kind of engineer who gets hired: real shipped projects, a credible GitHub profile, competitive programming depth and career preparation.",
  },
  {
    q: "Can 3rd or 4th year students join?",
    a: "Yes, but Catalyst is designed primarily for Year 1 and Year 2 students, because the two-year arc is what lets skills, projects and a public profile compound before you graduate. Joining later leaves less runway for that to build.",
  },
];

export const faqCard = {
  title: "Save your free seat",
  body: "Sign up for uGSOT Catalyst in under a minute and join the live masterclass for free.",
};

export const footerInfo = {
  heading: ["Now choose how", "far you want to go."],
  audience: { before: "For ambitious ", highlight: "Year 1 & Year 2", after: " students across India." },
  watermark: { src: "https://sot.upgrad.com/catalyst/assets/uGSOT-Catayst.png", width: 3851, height: 459 },
  tagline: "Your college gives you a degree. uGSOT Catalyst helps you catalyze it.",
  rotatingWords: ["Learn.", "Build.", "Compete.", "Get Hired.", "Software Engineers."],
  logo: { src: "https://sot.upgrad.com/catalyst/assets/ugsot_x_catalyst_logo_white.png", width: 441, height: 56 },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61584595769199" },
    { label: "Instagram", href: "https://www.instagram.com/upgrad_schooloftech/" },
    { label: "X", href: "https://x.com/uGSOT" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/upgrad-school-of-technology" },
    { label: "YouTube", href: "https://www.youtube.com/@upGradSchoolofTechnology" },
  ] as const,
  disclaimer:
    "uGSOT Catalyst is a technology accelerator by upGrad School of Technology. It runs alongside your existing college degree and does not replace uGSOT Campus, the full-time higher-education experience offered by upGrad School of Technology.",
};
