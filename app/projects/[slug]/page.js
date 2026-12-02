import { getProject, getProjects } from "@/lib/projects";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Markdown from "@/components/ui/Markdown";
import Section from "@/components/ui/Section";
import Tag from "@/components/ui/Tag";
import TextLink from "@/components/ui/TextLink";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }) {
  const project = getProject(params.slug);

  if (!project) {
    return (
      <main>
        <Section as="div" className="text-center">
          <Heading as="h1">Project not found</Heading>
          <p className="mt-8 text-muted">
            There is no project with that address.
          </p>
          <TextLink href="/#Projects" icon="back" className="mt-8">
            Back to projects
          </TextLink>
        </Section>
      </main>
    );
  }

  return (
    <main>
      <Section as="div">
        <div className="max-w-3xl">
          <TextLink href="/#Projects" icon="back">
            Back to projects
          </TextLink>
          <Heading as="h1" className="mt-8">
            {project.title}
          </Heading>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </ul>
          <Image
            src={project.image}
            alt={project.title}
            width={960}
            height={540}
            className="mt-8 aspect-video w-full rounded-md object-cover"
            priority
          />
          {project.body && (
            <div className="mt-8">
              <Markdown>{project.body}</Markdown>
            </div>
          )}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {project.url && (
              <Button href={project.url} target="_blank">
                Live Site
              </Button>
            )}
            {project.github && (
              <Button href={project.github} target="_blank">
                {project.github2 ? "Frontend Code" : "View Code"}
              </Button>
            )}
            {project.github2 && (
              <Button href={project.github2} target="_blank">
                Backend Code
              </Button>
            )}
          </div>
        </div>
      </Section>
    </main>
  );
}
