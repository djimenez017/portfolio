const sizes = {
  lg: "text-4xl lg:text-5xl",
  md: "text-2xl lg:text-3xl",
};

export default function Heading({
  as: Tag = "h2",
  size = "lg",
  className = "",
  children,
}) {
  return (
    <Tag className={`font-blackhawk text-orange ${sizes[size]} ${className}`}>
      {children}
    </Tag>
  );
}
