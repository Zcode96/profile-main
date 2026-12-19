export function SectionHeading({ index, label, title, intro }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-700">
        {index} / {label}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-slate-600 leading-relaxed">{intro}</p>}
    </div>
  )
}
