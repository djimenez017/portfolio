import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const icons = {
  back: FiArrowLeft,
  next: FiArrowRight,
  external: FiArrowUpRight,
};

export default function TextLink({
  href,
  icon = "next",
  external = false,
  className = "",
  children,
}) {
  const Icon = icons[icon];

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-orange transition-colors hover:text-white ${className}`}
    >
      {icon === "back" && <Icon aria-hidden="true" />}
      {children}
      {icon !== "back" && <Icon aria-hidden="true" />}
    </Link>
  );
}
