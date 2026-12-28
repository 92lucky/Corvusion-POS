
export function formatPrice(value: number) {
  return value.toLocaleString("id-ID")
}

export function formatTime(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date))
}

export function getPaymentLabel(paymentMethod: string) {
  switch (paymentMethod) {
    case "CASH":
      return "Tunai"
    case "QRIS":
      return "QRIS"
    case "TRANSFER":
      return "Transfer"
    case "DEBIT":
      return "Debit"
    default:
      return paymentMethod
  }
}
