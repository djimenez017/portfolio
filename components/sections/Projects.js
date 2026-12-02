import { getProjects } from "@/lib/projects";
import Card from "@/components/ui/Card";
import Heading from "@/components/ui/Heading";

export default function Projects() {
  const projects = getProjects();

  return (
    <div className="w-full">
      <Heading className="text-center">Projects</Heading>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
