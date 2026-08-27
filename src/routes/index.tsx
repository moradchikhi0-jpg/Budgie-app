import { createFileRoute } from "@tanstack/react-router"

import { FieldGuide } from "#/components/FieldGuide.tsx"
import { GenderGuide } from "#/components/GenderGuide.tsx"
import { UploadCard } from "#/components/UploadCard.tsx"

export const Route = createFileRoute("/")({ component: Home })

function BirdMascot() {
  return (
    <div className="relative">
      <img
        src="/budgie-photo.png"
        alt="طائر بادجي حقيقي"
        className="aspect-square w-64 rounded-[2rem] object-cover shadow-[0_30px_70px_-25px_rgba(50,90,50,0.55)] ring-4 ring-white sm:w-72"
      />
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-brand-foreground shadow-lg">
        طائر الدُرّة
      </div>
    </div>
  )
}

function Home() {
  return (
    <main className="min-h-screen bg-cream font-sans text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="شعار بادجي"
              className="size-9 rounded-lg object-cover"
            />
            <span className="font-display text-lg font-black">بادجي</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-muted-foreground sm:flex">
            <a
              href="#identify"
              className="transition-colors hover:text-foreground"
            >
              تحديد
            </a>
            <a
              href="#guide"
              className="transition-colors hover:text-foreground"
            >
              الموسوعة
            </a>
            <a
              href="#gender"
              className="transition-colors hover:text-foreground"
            >
              الجنس
            </a>
          </nav>
        </div>
      </header>

      {/* Hero + Upload */}
      <section
        id="identify"
        className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-12 pb-16 lg:grid-cols-2 lg:items-center lg:pt-16"
      >
        <div className="text-center lg:text-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-leaf px-3 py-1 text-xs font-bold text-brand-deep">
            <span className="size-2 rounded-full bg-brand" />
            رفيقك في عالم الدُرّة
          </span>
          <h1 className="mt-4 font-display text-4xl font-black leading-[1.1] text-foreground sm:text-5xl">
            اكتشف اسم طفرة طائرك
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground lg:mx-0">
            ارفع صورة لطائر الدُرّة واعرف طفرته ولونه وجنسه، وتصفّح موسوعة الطفرات
            ودليل تحديد الجنس بالتفصيل.
          </p>
          <div className="mt-8 flex items-center justify-center lg:mt-6 lg:justify-start">
            <BirdMascot />
          </div>
        </div>

        <div className="flex flex-col items-center">
          <UploadCard />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            تحليل فوري بالذكاء الاصطناعي لصورة طائرك — الطفرة واللون والجنس.
          </p>
        </div>
      </section>

      {/* Divider decoration */}
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4">
        <div className="h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* Field guide */}
      <div className="py-16">
        <FieldGuide />
      </div>

      {/* Gender guide */}
      <div
        id="gender"
        className="bg-gradient-to-b from-transparent to-sun/20 py-16"
      >
        <GenderGuide />
      </div>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-card py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="شعار بادجي"
              className="size-7 rounded-md object-cover"
            />
            <span className="font-display font-extrabold">بادجي</span>
          </div>
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            المعرفة هي أفضل رعاية. استمتع بتعلّم المزيد عن طائر الدُرّة الجميل —
            معلومات تثقيفية عامة وليست بديلاً عن نصيحة الطبيب البيطري.
          </p>
          <p className="text-[11px] text-muted-foreground">
            Based on vibe-coding-template-web · Created with HappySeeds
          </p>
        </div>
      </footer>
    </main>
  )
}
