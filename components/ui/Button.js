import Link from "next/link";

export default function Button({
  href,
  children,
  target,
  download = false,
  className = "",
}) {
  const classes = `inline-flex items-center justify-center gap-2 border-2 border-orange px-6 py-3 text-center font-sans text-sm font-semibold uppercase tracking-wide text-orange transition duration-300 ease-in-out hover:bg-orange hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`;

  if (!href) {
    return (
      <button type="button" className={classes}>
        {children}
      </button>
    );
  }

  return (
    <Link
      href={href}
      target={target}
      download={download || undefined}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={classes}
    >
      {children}
    </Link>
  );
}
