"use client";

// React warns when it renders an executable script in the browser, so the type
// changes there. The server-rendered copy is the one that runs, before paint.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
