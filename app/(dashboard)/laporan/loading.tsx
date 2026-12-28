
import Skeleton from "@/app/components/shared/loading/Skeleton"

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50/70 animate-pulse">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

        {/* HEADER */}
        <header className="mb-7">
          <Skeleton className="h-3 w-36" />
          <Skeleton className="mt-3 h-8 w-32" />
          <Skeleton className="mt-2 h-4 w-64" />
        </header>

        {/* RINGKASAN */}
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-px flex-1" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-7 w-7 rounded-lg" />
                </div>
                <Skeleton className="mt-4 h-7 w-32" />
                <Skeleton className="mt-2 h-3 w-28" />
              </div>
            ))}
          </div>
        </section>

        {/* PENJUALAN */}
        <ReportSection titleWidth="w-20">
          <ReportCardSkeleton />
        </ReportSection>

        {/* PEMBELIAN */}
        <ReportSection titleWidth="w-20">
          <ReportCardSkeleton />
        </ReportSection>

        {/* OPERASIONAL */}
        <ReportSection titleWidth="w-28">
          <div className="grid min-w-0 gap-4 lg:grid-cols-[3fr_2fr]">
            <ReportCardSkeleton />
            <ReportCardSkeleton />
          </div>
        </ReportSection>

        {/* LABA RUGI */}
        <ReportSection titleWidth="w-16">
          <div className="overflow-hidden rounded-xl border bg-white">
            <div className="flex items-center justify-between border-b p-5">
              <div className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-3 w-48" />
              </div>
              <Skeleton className="h-7 w-24 rounded-full" />
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex justify-between gap-4">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-28" />
                </div>
              ))}
            </div>
          </div>
        </ReportSection>

      </div>
    </main>
  )
}

function ReportSection({
  titleWidth,
  children,
}: {
  titleWidth: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center gap-3">
        <Skeleton className={`h-3 ${titleWidth}`} />
        <Skeleton className="h-px flex-1" />
      </div>
      {children}
    </section>
  )
}

function ReportCardSkeleton() {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-white">
      <div className="space-y-2 border-b p-5">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-3 w-52" />
      </div>

      <div className="space-y-5 p-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </div>
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    </div>
  )
}
