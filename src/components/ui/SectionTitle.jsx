const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-9 border-t border-slate-200 pt-5 dark:border-slate-800">
    <h2 className="font-serif text-4xl tracking-tight md:text-5xl">{title}</h2>
    {subtitle && (
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">{subtitle}</p>
    )}
  </div>
);

export default SectionTitle;
