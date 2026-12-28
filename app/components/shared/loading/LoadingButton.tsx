
import { Button } from "@/components/ui/button"

import { cn } from "cn"
import type { ComponentProps } from "react"
import LoadingSpinner from "./LoadingSpinner"


interface LoadingButtonProps extends ComponentProps<typeof Button> {
  isLoading?: boolean
  loadingText?: string
}

export default function LoadingButton({
  isLoading = false,
  loadingText,
  disabled,
  children,
  className,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      {...props}
      disabled={disabled || isLoading}
      className={cn(className)}
    >
      {isLoading && <LoadingSpinner size={16} />}
      {isLoading ? loadingText || children : children}
    </Button>
  )
}
