import Image from "next/image";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import TextLink from "@/components/ui/TextLink";

const MAX_TAGS = 3;

export default function Card({ project }) {
  const { title, url, tech, description, image, slug } = project;

  if (!slug) return null;

  const visibleTags = tech.slice(0, MAX_TAGS);
  const hiddenCount = tech.length - visibleTags.length;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md bg-surface">
      <Link href={`/projects/${slug}`} tabIndex={-1} aria-hidden="true">
        <Image
          src={image}
          alt=""
          width={400}
          height={225}
          className="aspect-video w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-white">
          <Link href={`/projects/${slug}`} className="hover:text-orange">
            {title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-muted">{description}</p>
        {visibleTags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {visibleTags.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
            {hiddenCount > 0 && <Tag>+{hiddenCount}</Tag>}
          </ul>
        )}
        <div className="mt-auto flex items-center gap-6 pt-6">
          <TextLink href={`/projects/${slug}`}>View project</TextLink>
          {url && (
            <TextLink href={url} icon="external" external>
              Live site
            </TextLink>
          )}
        </div>
      </div>
    </article>
  );
}
