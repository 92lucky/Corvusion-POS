import LoadingSpinner from "./LoadingSpinner"







interface LoadingOverlayProps {
  message?: string
  fullScreen?: boolean
}

export default function LoadingOverlay({
  message = "Memuat...",
  fullScreen = false,
}: LoadingOverlayProps) {
  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background"
          : "absolute inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-background/80 backdrop-blur-sm"
      }
      role="status"
      aria-live="polite"
    >
      <LoadingSpinner size={28} className="text-primary" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  )
}
