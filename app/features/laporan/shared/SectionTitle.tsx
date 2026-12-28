
type Props = {
  title: string
  description?: string
}

export default function SectionTitle({
  title,
  description,
}: Props) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-semibold tracking-tight text-slate-900">
        {title}
      </h2>

      {description && (
        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      )}
    </div>
  )
}
