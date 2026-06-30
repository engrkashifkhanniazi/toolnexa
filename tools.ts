export type ToolCategory = "text" | "image" | "security" | "convert" | "career";

export interface ToolDef {
  slug: string;
  name: string;
  shortDesc: string;
  signature: string; // mono "function signature" style label
  category: ToolCategory;
  pro: boolean;
}

export const categories: Record<ToolCategory, string> = {
  text: "Text & Words",
  image: "Image",
  security: "Security",
  convert: "Convert & Calculate",
  career: "Career (AI)",
};

export const tools: ToolDef[] = [
  {
    slug: "word-counter",
    name: "Word Counter",
    shortDesc: "Count words, characters, sentences and reading time as you type.",
    signature: "count(text) → words, chars, time",
    category: "text",
    pro: false,
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    shortDesc: "Turn any link or text into a downloadable QR code instantly.",
    signature: "encode(text) → qr.png",
    category: "convert",
    pro: false,
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    shortDesc: "Shrink image file size in your browser — nothing uploaded to a server.",
    signature: "compress(image, quality) → smaller_file",
    category: "image",
    pro: false,
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    shortDesc: "Create strong, random passwords with a live strength meter.",
    signature: "generate(length, rules) → password",
    category: "security",
    pro: false,
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    shortDesc: "Convert length, weight and temperature between common units.",
    signature: "convert(value, from, to) → result",
    category: "convert",
    pro: false,
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    shortDesc: "Find an exact age in years, months and days from a birth date.",
    signature: "diff(birthDate, today) → y, m, d",
    category: "convert",
    pro: false,
  },
  {
    slug: "ai-resume-builder",
    name: "AI Resume Builder",
    shortDesc: "Turn your work history into an ATS-friendly resume in seconds.",
    signature: "draft(experience) → resume.txt",
    category: "career",
    pro: true,
  },
  {
    slug: "ai-cover-letter",
    name: "AI Cover Letter Generator",
    shortDesc: "Generate a tailored cover letter for any job in one pass.",
    signature: "draft(job, skills) → letter.txt",
    category: "career",
    pro: true,
  },
  {
    slug: "ai-bio-generator",
    name: "AI Bio Generator",
    shortDesc: "Write a short, sharp bio for LinkedIn, Instagram or X.",
    signature: "draft(role, tone) → bio.txt",
    category: "career",
    pro: true,
  },
];

export const getTool = (slug: string) => tools.find((t) => t.slug === slug);
export const freeTools = tools.filter((t) => !t.pro);
export const proTools = tools.filter((t) => t.pro);
