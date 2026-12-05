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
            I&apos;m Daniel Jimenez, a web developer and systems administrator.
            I got my start in IT support at Exact Staff, then moved into web
            development, where I helped build a job board and an employee
            training portal. Today, I manage VMware infrastructure, Microsoft
            365, and backup and recovery systems at MedPOINT Management. I also
            work on how employees securely access company tools and resources.
          </p>
          <p>
            bring both sides of that experience to my own projects. For
            SitePointer, I built the website in Next.js, connected it to Ghost
            so publishing could happen independently of code changes, and
            deployed it with Coolify on self-hosted infrastructure. I enjoy
            working across those layers, from what someone sees in the browser
            to how the site is published, deployed, and maintained.
          </p>
        </div>
        <div className="mt-8">
          <Button href="/About">More About Me</Button>
        </div>
      </div>
      <div className="hidden w-full lg:block lg:w-1/2 lg:self-stretch">
        <SkillsImages />
      </div>
    </div>
  );
}
