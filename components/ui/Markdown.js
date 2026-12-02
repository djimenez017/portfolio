import ReactMarkdown from "react-markdown";
import Heading from "@/components/ui/Heading";

const components = {
  h2: ({ children }) => (
    <Heading size="md" className="mt-12 first:mt-0">
      {children}
    </Heading>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 text-lg font-semibold text-white">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-base leading-relaxed lg:text-lg">{children}</p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-orange underline underline-offset-2 hover:text-white"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed marker:text-orange lg:text-lg">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed marker:text-orange lg:text-lg">
      {children}
    </ol>
  ),
  code: ({ children }) => (
    <code className="rounded bg-white/5 px-1.5 py-0.5 text-[0.9em] text-orange">
      {children}
    </code>
  ),
};

export default function Markdown({ children }) {
  return <ReactMarkdown components={components}>{children}</ReactMarkdown>;
}
