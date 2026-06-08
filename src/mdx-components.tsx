import type { MDXComponents } from "mdx/types";

/**
 * Komponen default untuk semua konten MDX (blog).
 * Override elemen di sini supaya tulisan ikut design token & tetap aksesibel.
 * Wajib ada di root app untuk @next/mdx di App Router.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => (
      <h1 className="mt-8 text-3xl font-bold tracking-tight" {...props} />
    ),
    h2: (props) => (
      <h2 className="mt-8 text-2xl font-semibold tracking-tight" {...props} />
    ),
    h3: (props) => (
      <h3 className="mt-6 text-xl font-semibold tracking-tight" {...props} />
    ),
    p: (props) => <p className="mt-4 leading-7 text-foreground" {...props} />,
    a: (props) => (
      <a className="text-accent underline underline-offset-4" {...props} />
    ),
    ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6" {...props} />,
    ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6" {...props} />,
    code: (props) => (
      <code
        className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm"
        {...props}
      />
    ),
    pre: (props) => (
      <pre
        className="mt-4 overflow-x-auto rounded-base border border-border bg-surface p-4 text-sm"
        {...props}
      />
    ),
    ...components,
  };
}
