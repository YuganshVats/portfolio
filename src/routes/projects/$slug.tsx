import { createFileRoute } from "@tanstack/react-router";
import { ProjectDetails } from "@/pages/ProjectDetails";

export const Route = createFileRoute("/projects/$slug")({
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  return <ProjectDetails slug={slug} />;
}
