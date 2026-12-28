
import { LoaderCircle } from "lucide-react"
import { cn } from "cn"

interface LoadingSpinnerProps {
  className?: string
  size?: number
}

export default function LoadingSpinner({
  className,
  size = 20,
}: LoadingSpinnerProps) {
  return (
    <LoaderCircle
      size={size}
      className={cn("animate-spin", className)}
      aria-hidden="true"
    />
  )
}
