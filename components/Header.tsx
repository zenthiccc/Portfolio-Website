import { profile } from "@/lib/data";
import { AccentPicker } from "./AccentPicker";
import { TerminalWindow } from "./TerminalWindow";

export function Header() {
  return (
    <header className="z-20 bg-background lg:sticky lg:top-0 lg:pt-3 lg:pb-3.25">
      <TerminalWindow path="~/about">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
          <div>
            <h1 className="font-display text-[clamp(2rem,10vw,3rem)] leading-none">
              {profile.name}
              <span
                aria-hidden="true"
                className="ml-2 inline-block h-[0.6em] w-[0.35em] bg-accent motion-safe:animate-cursor"
              />
            </h1>
            <p className="mt-2 max-w-md text-sm text-muted">
              {profile.tagline}
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <nav className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm">
              {profile.links.map((link, index) => (
                <span key={link.label} className="flex items-center gap-x-3">
                  {index > 0 ? <span className="text-border">/</span> : null}
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </nav>
            <AccentPicker />
          </div>
        </div>
      </TerminalWindow>
    </header>
  );
}
