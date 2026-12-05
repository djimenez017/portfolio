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
    subtitle:
      "Bachelor of Science, Computer Information Technology, Minor in Graphic Design",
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
              I&apos;m Daniel Jimenez, a web developer and systems
              administrator. I&apos;ve built software for recruiting and
              employee training, and I manage the infrastructure, identity, and
              backup systems people rely on at work.
            </p>
            <p>
              I started in IT support at Exact Staff, helping employees with
              day-to-day technology issues. I moved into web development and
              worked on a Next.js job board and an employee training portal
              built with React, TypeScript, and GraphQL. Working in support
              taught me to pay attention to where people get stuck, a habit I
              carried into building tools for recruiters and employees.
            </p>
            <p>
              Today, I&apos;m a System Administrator II at MedPOINT Management.
              I manage VMware infrastructure, administer Microsoft 365 and
              Microsoft Entra ID, and support backup and recovery with Veeam. I
              also work on endpoint management, access policies, and audit
              readiness in a healthcare environment.{" "}
            </p>
            <p>
              Both disciplines come together in projects like SitePointer. I
              built the site with Next.js, integrated Ghost so new articles
              could be published independently of code changes, and deployed it
              using Coolify. On that project, how the site would be published
              and maintained was part of how I designed it from the start.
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
