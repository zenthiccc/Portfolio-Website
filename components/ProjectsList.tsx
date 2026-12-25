import { getRepos } from "@/lib/github";
import { ProjectItem } from "./ProjectItem";
import { TerminalSection } from "./TerminalWindow";

export async function ProjectsList() {
  const repos = await getRepos();

  return (
    <TerminalSection id="projects" title="Projects" path="~/projects">
      {repos.length === 0 ? (
        <p className="text-sm text-muted">No projects to show right now.</p>
      ) : (
        <div className="flex flex-col gap-9">
          {repos.map((repo) => (
            <ProjectItem key={repo.url} repo={repo} />
          ))}
        </div>
      )}
    </TerminalSection>
  );
}
