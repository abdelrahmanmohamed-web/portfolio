import { isValidElement, type ReactNode } from "react";
import { type Components, MarkdownAsync } from "react-markdown";
import rehypePrettyCode, {
  type Options as RehypePrettyCodeOptions,
} from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { slugify } from "@/lib/services/readme.service";

interface ReadmeRendererProps {
  content: string;
}

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

const prettyCodeOptions: RehypePrettyCodeOptions = {
  theme: {
    light: "github-light",
    dark: "github-dark",
  },
  keepBackground: false,
};

const markdownComponents: Components = {
  h1({ children, ...props }) {
    const id = slugify(extractText(children));
    return (
      <h1
        id={id}
        className="mt-10 mb-4 scroll-mt-24 border-b border-border-subtle pb-2 text-start text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl"
        {...props}
      >
        {children}
      </h1>
    );
  },
  h2({ children, ...props }) {
    const id = slugify(extractText(children));
    return (
      <h2
        id={id}
        className="mt-10 mb-4 scroll-mt-24 border-b border-border-subtle pb-2 text-start text-xl font-bold tracking-tight text-text-primary sm:text-2xl"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3({ children, ...props }) {
    const id = slugify(extractText(children));
    return (
      <h3
        id={id}
        className="mt-8 mb-3 scroll-mt-24 text-start text-lg font-bold tracking-tight text-text-primary sm:text-xl"
        {...props}
      >
        {children}
      </h3>
    );
  },
  p({ children, ...props }) {
    return (
      <p
        className="my-4 text-start text-base leading-relaxed text-text-primary"
        {...props}
      >
        {children}
      </p>
    );
  },
  a({ href, children, ...props }) {
    const isExternal = Boolean(href && /^https?:\/\//i.test(href));
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="font-medium text-accent underline decoration-amber/50 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
        {...props}
      >
        {children}
      </a>
    );
  },
  blockquote({ children, ...props }) {
    return (
      <blockquote
        className="my-6 rounded-e-xl border-s-4 border-amber bg-amber/5 px-4 py-3 text-start text-text-muted italic"
        {...props}
      >
        {children}
      </blockquote>
    );
  },
  ul({ children, ...props }) {
    return (
      <ul
        className="my-4 list-disc space-y-2 ps-6 text-start text-text-primary"
        {...props}
      >
        {children}
      </ul>
    );
  },
  ol({ children, ...props }) {
    return (
      <ol
        className="my-4 list-decimal space-y-2 ps-6 text-start text-text-primary"
        {...props}
      >
        {children}
      </ol>
    );
  },
  li({ children, ...props }) {
    return (
      <li className="leading-relaxed" {...props}>
        {children}
      </li>
    );
  },
  table({ children, ...props }) {
    return (
      <div className="my-6 w-full overflow-x-auto rounded-xl border border-amber/40">
        <table className="w-full border-collapse text-start text-sm" {...props}>
          {children}
        </table>
      </div>
    );
  },
  thead({ children, ...props }) {
    return (
      <thead
        className="border-b border-amber/40 bg-amber/10 text-text-primary"
        {...props}
      >
        {children}
      </thead>
    );
  },
  th({ children, ...props }) {
    return (
      <th className="px-4 py-3 text-start font-semibold" {...props}>
        {children}
      </th>
    );
  },
  td({ children, ...props }) {
    return (
      <td
        className="border-t border-border-subtle px-4 py-3 text-start text-text-muted"
        {...props}
      >
        {children}
      </td>
    );
  },
  hr({ ...props }) {
    return <hr className="my-8 border-border-subtle" {...props} />;
  },
  pre({ children, ...props }) {
    return (
      <pre
        dir="ltr"
        className="my-6 overflow-x-auto rounded-xl border border-amber/40 bg-surface-card p-4 font-mono text-sm leading-relaxed"
        {...props}
      >
        {children}
      </pre>
    );
  },
  code({ className, children, ...props }) {
    const isBlockCode = "data-theme" in props || "data-language" in props;

    if (isBlockCode) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }

    return (
      <code
        dir="ltr"
        className="rounded-md border border-amber/30 bg-amber/10 px-1.5 py-0.5 font-mono text-[0.875em] text-text-primary"
        {...props}
      >
        {children}
      </code>
    );
  },
  img({ src, alt, ...props }) {
    if (!src) return null;
    return (
      // biome-ignore lint/performance/noImgElement: external README images have unknown dimensions
      <img
        src={src}
        alt={alt ?? ""}
        loading="lazy"
        className="my-6 max-h-[32rem] w-auto rounded-xl border border-amber/40 object-contain shadow-md"
        {...props}
      />
    );
  },
};

export async function ReadmeRenderer({ content }: ReadmeRendererProps) {
  return (
    <div className="min-w-0">
      <MarkdownAsync
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypePrettyCode, prettyCodeOptions]]}
        components={markdownComponents}
      >
        {content}
      </MarkdownAsync>
    </div>
  );
}
