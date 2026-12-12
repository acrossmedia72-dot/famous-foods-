/** Four simple steps. */
export function HowItWorks({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(([t, d], i) => (
        <li key={t} className="card rounded-2xl p-6">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-display text-lg text-white">{i + 1}</span>
          <h3 className="mt-4 text-lg">{t}</h3>
          <p className="mt-1.5 text-[15px] text-muted">{d}</p>
        </li>
      ))}
    </ol>
  );
}
