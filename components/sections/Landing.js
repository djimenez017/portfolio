import Button from "@/components/ui/Button";
import AnimatedLogo from "@/components/ui/AnimatedLogo";

export default function Landing() {
  return (
    <div className="flex w-full flex-col items-start gap-12 lg:flex-row lg:items-center">
      <div className="w-full lg:w-1/2">
        <p className="mb-3 text-lg text-muted">Hello there, my name is</p>
        <h1 className="pb-6 font-blackhawk text-5xl text-orange lg:text-7xl xl:text-8xl">
          Daniel Jimenez
        </h1>
        <p className="max-w-xl text-lg text-white lg:text-2xl">
          Web Developer with a background in IT infrastructure and a passion
          for building modern, efficient, user-focused web apps.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/#Contact">Contact</Button>
          <Button href="/DanielJimenez.pdf" target="_blank" download>
            My Resume
          </Button>
        </div>
      </div>
      <div className="hidden w-1/2 justify-center lg:flex">
        <AnimatedLogo size={400} />
      </div>
    </div>
  );
}
