export default function PageHeading({ title, subtitle, children }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 max-w-prose text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
