import type { ReactNode } from "react";

type TerminalWindowProps = {
  path: string;
  className?: string;
  barClassName?: string;
  children: ReactNode;
};

export function TerminalWindow({
  path,
  className = "",
  barClassName = "",
  children,
}: TerminalWindowProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <div aria-hidden="true" className={`shrink-0 bg-background ${barClassName}`}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center rounded-t-lg border border-border bg-surface px-4 py-2.5 text-xs text-muted">
          <span className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-window-close" />
            <span className="h-3 w-3 rounded-full bg-window-minimize" />
            <span className="h-3 w-3 rounded-full bg-window-zoom" />
          </span>
          <span>{path}</span>
        </div>
      </div>
      <div className="min-h-0 overflow-y-auto rounded-b-lg border border-t-0 border-border p-4 sm:px-5">
        {children}
      </div>
    </div>
  );
}

type TerminalSectionProps = Omit<TerminalWindowProps, "barClassName"> & {
  id: string;
  title: string;
};

export function TerminalSection({
  id,
  title,
  children,
  ...windowProps
}: TerminalSectionProps) {
  return (
    <section aria-labelledby={`${id}-heading`}>
      <TerminalWindow
        {...windowProps}
        // The backing above the bar hides content if the header renders a few
        // pixels short of the offset, which varies by browser and zoom.
        barClassName="sticky top-0 z-10 before:absolute before:inset-x-0 before:bottom-full before:h-4 before:bg-background lg:top-43"
      >
        <h2
          id={`${id}-heading`}
          className="mb-6 font-display text-3xl leading-none sm:text-4xl"
        >
          <span aria-hidden="true" className="text-accent">
            &gt;{" "}
          </span>
          {title}
        </h2>
        {children}
      </TerminalWindow>
    </section>
  );
}
