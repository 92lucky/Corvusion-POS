import LoadingOverlay from "./components/shared/loading/LoadingOverlay";



export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-background">
      <LoadingOverlay
        fullScreen
        message="Memuat halaman..."
      />
    </div>
  )
}
