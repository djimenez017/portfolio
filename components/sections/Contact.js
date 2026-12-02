import { AiOutlineMail, AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { RiTwitterXFill } from "react-icons/ri";
import Button from "../ui/Button";
import Heading from "../ui/Heading";

const links = [
  {
    href: "mailto:djimenez017@gmail.com",
    label: "Email Me",
    icon: AiOutlineMail,
  },
  {
    href: "https://twitter.com/Dann3rs",
    label: "X",
    icon: RiTwitterXFill,
    external: true,
  },
  {
    href: "https://github.com/djimenez017",
    label: "GitHub",
    icon: AiFillGithub,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/djimenez017/",
    label: "LinkedIn",
    icon: AiFillLinkedin,
    external: true,
  },
];

export default function Contact() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <Heading>Let&apos;s Connect</Heading>
      <p className="mt-8 text-base leading-relaxed lg:text-lg">
        Whether you want to talk about JavaScript, web performance,
        infrastructure, or even movies. I&apos;m always open to connecting.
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
