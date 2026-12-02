import SkillsImages from "../ui/SkillsImages";
import Button from "../ui/Button";
import Heading from "../ui/Heading";

export default function About() {
  return (
    <div className="flex flex-col items-start gap-12 lg:flex-row lg:items-center">
      <div className="w-full lg:w-1/2">
        <Heading>About</Heading>
        <div className="mt-8 space-y-4 text-base leading-relaxed lg:pr-10 lg:text-lg">
          <p>
            I started my tech career right out of college at Exact Staff, working
            in IT support. With a background in Computer Information Technology
            and a strong interest in web development, I quickly transitioned into
            front-end work contributing to internal tools and business websites
            using JavaScript and React.
          </p>
          <p>
            That initiative led to a promotion into a dedicated Web Developer
            role, where I built real-world applications and expanded my knowledge
            in TypeScript, GraphQL, and modern development workflows.
          </p>
          <p>
            Today, I&apos;m bringing together my development skills and systems
            background to pursue full-time or freelance roles in front-end or
            full-stack development. I love solving problems with clean, scalable
            code and I&apos;m always learning.
          </p>
        </div>
        <div className="mt-8">
          <Button href="/About">About Me</Button>
        </div>
      </div>
      <div className="hidden w-full lg:block lg:w-1/2 lg:self-stretch">
        <SkillsImages />
      </div>
    </div>
  );
}
