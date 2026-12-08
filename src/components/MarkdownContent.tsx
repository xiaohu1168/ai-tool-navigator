"use client";

import ReactMarkdown, { type Components } from "react-markdown";

const components: Components = {
  // An image alone in a paragraph becomes a <figure>; render the paragraph as
  // a <div> so the <figure> is not nested inside a <p>.
  p: ({ node, children }) => {
    const child = node?.children?.[0];
    const onlyImage =
      node?.children?.length === 1 &&
      child?.type === "element" &&
      child.tagName === "img";
    return onlyImage ? <div>{children}</div> : <p>{children}</p>;
  },
  img: ({ src, alt, title }) => {
    if (!src || typeof src !== "string") return null;
    return (
      <figure className="not-prose my-6">
        <img
          src={src}
          alt={alt || ""}
          title={title || undefined}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-xl border border-border/60 bg-card"
        />
        {title ? (
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            {title}
          </figcaption>
        ) : null}
      </figure>
    );
  },
};

export default function MarkdownContent({ content, className }: { content: string; className?: string }) {
  return (
    <div className={`prose prose-sm md:prose-base prose-slate dark:prose-invert max-w-none leading-relaxed ${className || ""}`}>
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}
