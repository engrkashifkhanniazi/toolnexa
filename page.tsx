import type { Metadata } from "next";
import ToolPageShell from "@/components/ToolPageShell";
import WordCounterTool from "./WordCounterTool";
import { getTool } from "@/lib/tools";

const tool = getTool("word-counter")!;

export const metadata: Metadata = {
  title: "Free Word Counter Tool Online — Count Words & Characters Instantly",
  description:
    "Count words, characters, sentences and estimated reading time as you type. Free, no signup, works entirely in your browser.",
  alternates: { canonical: "/tools/word-counter" },
};

export default function Page() {
  return (
    <ToolPageShell
      tool={tool}
      seoText={
        <>
          <h2 className="font-display font-semibold text-xl text-ink mb-3">
            About this word counter
          </h2>
          <p className="text-slate leading-relaxed mb-3">
            This free word counter is built for writers, students and
            professionals who need a quick, accurate count without opening a
            word processor. Paste your essay, article, social post or
            assignment and get an instant breakdown of words, characters,
            sentences, paragraphs and estimated reading time — all updated
            live as you type, with nothing sent to a server.
          </p>
          <p className="text-slate leading-relaxed">
            It's commonly used to check tweet and meta description lengths,
            stay inside a word limit for school or job applications, or
            estimate how long a blog post will take readers to finish. Since
            everything runs locally in your browser, your text is never
            uploaded or stored anywhere.
          </p>
        </>
      }
    >
      <WordCounterTool />
    </ToolPageShell>
  );
}
