import Landing from "@/components/sections/Landing";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Section from "@/components/ui/Section";

export default function Home() {
  return (
    <main>
      <Section
        id="Home"
        className="lg:flex lg:min-h-[calc(100svh-6rem)] lg:items-center lg:!py-16"
      >
        <Landing />
      </Section>

      <Section
        id="About"
        className="lg:flex lg:min-h-[100svh] lg:items-center lg:[&>*]:w-full"
      >
        <About />
      </Section>

      <Section
        id="Projects"
        className="lg:flex lg:min-h-[100svh] lg:flex-col lg:[&>*]:my-auto lg:[&>*]:w-full"
      >
        <Projects />
      </Section>

      <Section
        id="Contact"
        className="lg:flex lg:min-h-[100svh] lg:items-center lg:[&>*]:w-full"
      >
        <Contact />
      </Section>
    </main>
  );
}
