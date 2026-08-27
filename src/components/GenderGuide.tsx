import { GENDER_BEHAVIOR, GENDER_CERE, SERIES_EXPLAIN } from "#/lib/budgies.ts"

export function GenderGuide() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold tracking-wide text-brand">دليل عملي</p>
        <h2 className="mt-2 font-display text-3xl font-black text-foreground sm:text-4xl">
          تحديد جنس البادجي
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          انظر إلى القشدة (منطقة فتحتي الأنف فوق المنقار) ولونها — وهي أدق علامة،
          وتتغيّر مع العمر.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-card p-6 ring-1 ring-border lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-extrabold text-foreground">
              حسب لون القشدة
            </h3>
            <span className="rounded-full bg-sun/60 px-2.5 py-0.5 text-[11px] font-bold text-accent-foreground">
              الأضمن
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {GENDER_CERE.map((g) => (
              <div key={g.key} className="rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2">
                  <span
                    className="size-3 rounded-full"
                    style={{ background: g.dot }}
                  />
                  <p className="text-sm font-extrabold text-foreground">
                    {g.title}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {g.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-card p-6 ring-1 ring-border">
          <h3 className="font-display text-lg font-extrabold text-foreground">
            حسب السلوك
          </h3>
          <div className="mt-4 space-y-3">
            {GENDER_BEHAVIOR.map((g) => (
              <div key={g.key} className="rounded-2xl bg-muted/50 p-4">
                <div className="flex items-center gap-2">
                  <span
                    className="size-3 rounded-full"
                    style={{ background: g.dot }}
                  />
                  <p className="text-sm font-extrabold text-foreground">
                    {g.title}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {g.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-brand p-6 text-brand-foreground sm:p-8">
        <h3 className="font-display text-lg font-extrabold">
          فهم سلسلة الألوان
        </h3>
        <p className="mt-1 text-sm opacity-90">
          ألوان البادجي تعتمد على وجود أو غياب الصبغتين: الصفراء والسوداء.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(SERIES_EXPLAIN).map(([key, txt]) => (
            <div
              key={key}
              className="rounded-2xl bg-white/10 p-4 text-sm leading-relaxed"
            >
              {txt}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
