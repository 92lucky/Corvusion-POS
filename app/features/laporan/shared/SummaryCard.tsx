
import { Card, CardContent } from "@/components/ui/card"

type Props = {
  label: string
  value: string
  description: string
  icon?: React.ReactNode
  variant?: "featured" | "compact"
}

export default function SummaryCard({
  label,
  value,
  description,
  icon,
  variant = "featured",
}: Props) {
  const featured = variant === "featured"

  return (
    <Card className="h-full overflow-hidden border-slate-200 bg-white shadow-none">
      <CardContent
        className={
          featured
            ? "flex h-full min-h-[180px] flex-col justify-between p-6"
            : "flex h-full min-h-[120px] flex-col justify-between p-5"
        }
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-500">
            {label}
          </p>

          {icon && (
            <div
              className={`flex shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500 ${
                featured ? "h-10 w-10" : "h-8 w-8"
              }`}
            >
              {icon}
            </div>
          )}
        </div>

        <div className="mt-5 min-w-0">
          <p
            className={`truncate font-semibold tracking-tight text-slate-950 ${
              featured
                ? "text-2xl sm:text-3xl"
                : "text-xl"
            }`}
          >
            {value}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
