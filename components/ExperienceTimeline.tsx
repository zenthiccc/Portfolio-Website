import Image from "next/image";
import { experience } from "@/lib/data";
import { TerminalSection } from "./TerminalWindow";

export function ExperienceTimeline() {
  return (
    <TerminalSection
      id="experience"
      title="Work Experience"
      path="~/experience"
      className="lg:max-h-[calc(100dvh-11.5rem)]"
    >
      <ol className="flex flex-col gap-5 border-l border-border">
        {experience.map((entry) => (
          <li
            key={`${entry.company}-${entry.period}`}
            className="relative pl-6 sm:pl-8"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent"
            />
            <div className="flex items-start gap-3">
              <Image
                src={entry.logo.src}
                alt={entry.logo.alt}
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-md"
              />
              <div className="min-w-0">
                <p className="text-xs text-muted">{entry.period}</p>
                <p className="mt-1 font-semibold">{entry.company}</p>
                <p className="text-sm text-muted">{entry.role}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </TerminalSection>
  );
}
