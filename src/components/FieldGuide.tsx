import { useState } from "react"

import { byId, MUTATIONS, SERIES_LABEL, type Series } from "#/lib/budgies.ts"
import { cn } from "#/lib/utils.ts"

const FILTERS: { label: string; value: Series | "all" }[] = [
  { label: "الكل", value: "all" },
  { label: "خضراء", value: "green" },
  { label: "زرقاء", value: "blue" },
  { label: "صفراء/بيضاء", value: "yellow" },
  { label: "ظلال صامتة", value: "muted" },
]

export function FieldGuide() {
  const [filter, setFilter] = useState<Series | "all">("all")
  const [openId, setOpenId] = useState<string | null>(null)

  const list =
    filter === "all" ? MUTATIONS : MUTATIONS.filter((m) => m.series === filter)
  const open = openId ? byId(openId) : null

  return (
    <section className="mx-auto w-full max-w-6xl px-4">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold tracking-wide text-brand">الموسوعة</p>
        <h2 className="mt-2 font-display text-3xl font-black text-foreground sm:text-4xl">
          طفرات البادجي
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          استكشف أشهر الطفرات وألوانها وكيف تميّزها. اختر طفرة لعرض التفاصيل.
        </p>
      </div>

      {/* Filter chips */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => {
              setFilter(f.value)
              setOpenId(null)
            }}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              filter === f.value
                ? "bg-brand text-brand-foreground"
                : "bg-card text-muted-foreground ring-1 ring-border hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <button
            key={m.id}
            onClick={() => setOpenId(openId === m.id ? null : m.id)}
            className={cn(
              "group flex flex-col rounded-2xl bg-card p-5 text-start ring-1 ring-border transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-18px_rgba(50,90,50,0.5)]",
              openId === m.id && "ring-2 ring-brand",
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className="size-10 shrink-0 rounded-xl ring-1 ring-black/5"
                style={{
                  background: `linear-gradient(135deg, ${m.swatch}, ${m.swatch}88)`,
                }}
              />
              <div>
                <h3 className="font-display text-lg font-extrabold text-foreground">
                  {m.name}
                </h3>
                <p className="text-sm text-muted-foreground">{m.english}</p>
              </div>
            </div>
            <span className="mt-4 inline-flex w-fit rounded-full bg-leaf/70 px-2.5 py-0.5 text-[11px] font-bold text-brand-deep">
              {SERIES_LABEL[m.series]}
            </span>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">
              {m.short}
            </p>
            <p className="mt-4 text-sm font-semibold text-brand opacity-0 transition-opacity group-hover:opacity-100">
              عرض التفاصيل ←
            </p>
          </button>
        ))}
      </div>

      {/* Detail panel */}
      {open && (
        <div className="mt-8 overflow-hidden rounded-3xl bg-card ring-1 ring-border">
          <div
            className="h-2.5"
            style={{
              background: `linear-gradient(90deg, ${open.swatch}, ${open.swatch}55)`,
            }}
          />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="size-12 rounded-2xl ring-1 ring-black/5"
                style={{ background: open.swatch }}
              />
              <div>
                <h3 className="font-display text-2xl font-black text-foreground">
                  {open.name}
                </h3>
                <p className="text-sm font-medium text-muted-foreground">
                  {open.english} · {SERIES_LABEL[open.series]}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground/90">
              {open.description}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-muted/50 p-5">
                <h4 className="text-sm font-extrabold text-foreground">
                  صفات التمييز
                </h4>
                <ul className="mt-3 space-y-2">
                  {open.traits.map((t) => (
                    <li
                      key={t}
                      className="flex gap-2 text-sm text-foreground/85"
                    >
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-brand" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-leaf/50 p-5">
                <h4 className="text-sm font-extrabold text-foreground">
                  تحديد الجنس
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                  {open.gender}
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpenId(null)}
              className="mt-6 text-sm font-bold text-brand hover:text-brand-deep"
            >
              إغلاق التفاصيل ↑
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
