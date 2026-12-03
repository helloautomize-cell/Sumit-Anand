import type { LegalPageData } from "./types";
import { site, wa } from "@/lib/site";

const d: LegalPageData = {
  slug: "accessibility",
  title: "Accessibility Statement",
  shortTitle: "Accessibility",
  metaTitle: "Accessibility Statement | Dr. Sumit Anand, Gurugram",
  metaDesc: "Accessibility statement for Dr. Sumit Anand's website, covering WCAG 2.2 AA goals, keyboard access, text size, contrast, motion and feedback.",
  intro: "This website is being built for patients of different ages, vision levels, movement abilities and devices. The target is WCAG 2.2 level AA.",
  lastUpdated: "2026-12-03",
  sections: [
    {
      id: "commitment",
      title: "Our accessibility commitment",
      paras: [
        "Many visitors to this website have knee or hip pain, use a phone with one hand, or are helping an older parent. Accessibility is therefore part of the design requirement, not an afterthought.",
        "The target standard is the Web Content Accessibility Guidelines version 2.2, level AA. Work is checked during development and again before launch.",
      ],
    },
    {
      id: "measures",
      title: "Measures built into the site",
      bullets: [
        "Body text starts at 17 pixels or larger",
        "Tap targets are designed to be at least 48 pixels high or wide",
        "Text and interface colours are selected for at least 4.5:1 contrast where the design allows",
        "A skip link is provided for keyboard and screen reader users",
        "Pages use semantic headings, landmarks, labels and visible focus states",
        "The main menu can be closed with the Escape key",
        "Images have meaningful alternative text unless they are decorative",
        "Motion is reduced when the operating system requests reduced motion",
        "Content is server-rendered so key information is available even before scripts run",
        "A text-size control is available in the desktop utility bar",
      ],
    },
    {
      id: "keyboard-and-readers",
      title: "Keyboard and assistive technology",
      paras: [
        "The site is designed to be usable with a keyboard, modern screen readers, browser zoom and operating-system accessibility settings. Interactive elements are built as links, buttons or native controls where possible.",
        "You can use the browser's zoom or the site's A+ text-size control to enlarge text. Most content should remain usable without horizontal scrolling at mobile widths.",
      ],
    },
    {
      id: "motion",
      title: "Motion and animation",
      paras: [
        "Animations are decorative and are not required to understand the content. When your device is set to reduce motion, major animation, smooth scrolling and moving marquee behaviour should be reduced or removed.",
      ],
    },
    {
      id: "known-limits",
      title: "Known limitations",
      paras: [
        "Some images are placeholders while final approved artwork is being prepared. Their alternative text identifies them as placeholders or describes the planned subject.",
        "The embedded Google Map is provided by Google. Its internal accessibility is controlled by Google, though a text address, directions link, phone number and WhatsApp route are always provided nearby.",
        "Older scans, documents or images supplied by third parties may not always have ideal contrast or machine-readable text. The clinic can explain their content during a visit.",
      ],
    },
    {
      id: "compatibility",
      title: "Compatibility",
      paras: [
        "The website is intended for current versions of major mobile and desktop browsers. Older browsers or very small devices may not show every visual effect, but the main content and booking routes should remain available.",
      ],
    },
    {
      id: "feedback",
      title: "Accessibility feedback",
      paras: [
        "If you cannot use part of the website, need information in another format, or find a keyboard, contrast, focus or screen reader problem, please contact the clinic. Include the page address, the device and browser you use, and what happened.",
        "The clinic will review the issue and try to respond within a reasonable time. Urgent medical problems must not be sent through accessibility feedback; use emergency services instead.",
      ],
      links: [
        { href: `mailto:${site.emailUser}@${site.emailDomain}?subject=Accessibility%20feedback`, label: "Email accessibility feedback" },
        { href: wa("Hello Dr. Sumit Anand, I have accessibility feedback about the website."), label: "Send accessibility feedback on WhatsApp" },
      ],
    },
    {
      id: "review",
      title: "Review of this statement",
      paras: [
        "This statement is reviewed when the website changes or when an accessibility problem is reported. The date at the top shows the current version.",
      ],
    },
  ],
};

export default d;
