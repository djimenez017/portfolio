export default function Section({
  as: Tag = "section",
  id,
  className = "",
  children,
}) {
  return (
    <Tag
      id={id}
      className={`mx-auto w-11/12 max-w-screen-xl py-16 lg:w-5/6 lg:py-24 ${className}`}
    >
      {children}
    </Tag>
  );
}
