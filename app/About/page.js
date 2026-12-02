import Experience from "@/components/ui/Experience";
import Entry from "@/components/ui/Entry";
import Heading from "@/components/ui/Heading";
import Section from "@/components/ui/Section";

export const metadata = {
  title: "About Daniel Jimenez",
  description:
    "Web Developer with a passion for creating stunning and functional web applications",
};

const education = [
  {
    title: "California State University, Northridge",
    subtitle: "Bachelor of Science, Computer Information Technology",
    dates: "May 2012 - May 2018",
  },
  {
    title: "Coursera",
    subtitle: "Meta Front-End Developer Specialization",
    dates: "Jan 2023 - Sep 2023",
  },
];

export default function page() {
  return (
    <main>
      <Section as="div">
        <div className="max-w-3xl">
          <Heading as="h1">About</Heading>
          <div className="mt-8 space-y-4 text-base leading-relaxed lg:text-lg">
            <p>
              I&apos;m Daniel Jimenez, a web developer with a background in IT
              systems, front-end development, and automation. I earned a
              Bachelor of Science in Computer Information Technology with a
              Minor in Graphic Design from California State University,
              Northridge. My passion for development began in my senior year
              during a web development course, where I discovered the joy of
              turning ideas into interactive, user-focused applications.
            </p>
            <p>
              After graduating, I started my career in IT support at Exact
              Staff. While my initial role was in Helpdesk, my knowledge of HTML
              and JavaScript quickly opened doors to collaborate with the
              company&apos;s Web Developer. I contributed to front-end projects
              and was eventually promoted to a dedicated Web Developer position
              — where I worked with technologies like React, TypeScript, and
              GraphQL to build tools that improved onboarding and operations.
            </p>
          </div>

          <Heading size="md" className="mt-16">
            Professional Experience
          </Heading>
          <div className="mt-8">
            <Experience />
          </div>

          <Heading size="md" className="mt-16">
            Degrees and Certifications
          </Heading>
          <div className="mt-8 space-y-8">
            {education.map((item) => (
              <Entry key={item.title} {...item} />
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
