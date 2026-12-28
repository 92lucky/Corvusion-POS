
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type Props = {
  title: string
  description?: string
  children: React.ReactNode
}

export default function ReportCard({
  title,
  description,
  children,
}: Props) {
  return (
    <Card className="min-w-0 overflow-hidden border-slate-200 shadow-none">
      <CardHeader className="border-b border-slate-100 px-5 py-4">
        <CardTitle className="text-sm font-semibold text-slate-900">
          {title}
        </CardTitle>

        {description && (
          <p className="text-xs text-slate-500">
            {description}
          </p>
        )}
      </CardHeader>

      <CardContent className="min-w-0 p-5">
        {children}
      </CardContent>
    </Card>
  )
}
