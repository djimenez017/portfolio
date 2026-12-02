export default function Entry({ title, subtitle, dates, children }) {
  return (
    <article className="border-l-2 border-orange/40 pl-5">
      <div className="flex flex-col gap-1 md:grid md:grid-cols-[1fr_auto] md:items-baseline md:gap-x-6">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {dates && (
          <p className="order-last text-sm text-muted md:order-none">
            {dates}
          </p>
        )}
        {subtitle && <p className="text-muted">{subtitle}</p>}
      </div>
      {children && <div className="mt-4">{children}</div>}
    </article>
  );
}
