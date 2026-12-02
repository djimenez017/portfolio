import fs from "fs";
import path from "path";
import matter from "gray-matter";
import expenses from "@/assets/images/Projects/expenses.gif";
import gift from "@/assets/images/Projects/gift.webp";
import sitepointer from "@/assets/images/Projects/sitepointer.webp";

const images = {
  "expenses.gif": expenses,
  "gift.webp": gift,
  "sitepointer.webp": sitepointer,
};

const projectsDirectory = path.join(process.cwd(), "content/projects");

function readProject(filename) {
  const filePath = path.join(projectsDirectory, filename);
  const file = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(file);
  const image = images[data.image];

  if (!image) {
    throw new Error(`Unknown project image "${data.image}" in ${filename}`);
  }

  return {
    title: data.title,
    slug: data.slug,
    order: data.order ?? 0,
    image,
    url: data.url || null,
    github: data.github || null,
    github2: data.githubBackend || null,
    tech: data.tech ?? [],
    description: data.summary ?? "",
    body: content.trim(),
  };
}

export function getProjects() {
  return fs
    .readdirSync(projectsDirectory)
    .filter(
      (filename) => filename.endsWith(".md") && !filename.startsWith("_")
    )
    .map(readProject)
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug) {
  return getProjects().find((project) => project.slug === slug) ?? null;
}
