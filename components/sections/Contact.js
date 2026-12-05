import { AiOutlineMail, AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import Button from "../ui/Button";
import Heading from "../ui/Heading";

const links = [
  {
    href: "mailto:daniel@jimenez.tech",
    label: "Email Me",
    icon: AiOutlineMail,
  },
  {
    href: "https://www.linkedin.com/in/djimenez017/",
    label: "LinkedIn",
    icon: AiFillLinkedin,
    external: true,
  },
  {
    href: "https://github.com/djimenez017",
    label: "GitHub",
    icon: AiFillGithub,
    external: true,
  },
];

export default function Contact() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <Heading>Let&apos;s Connect</Heading>
      <p className="mt-8 max-w-2xl text-base leading-relaxed lg:text-lg">
        Have a role in mind, a project you&apos;d like to discuss, or a
        question about something I&apos;ve built? I&apos;m open to
        conversations about web development, systems administration, and
        projects that bring the two together.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
        {links.map(({ href, label, icon: Icon, external }) => (
          <Button
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            className="w-52"
          >
            <Icon aria-hidden="true" />
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
