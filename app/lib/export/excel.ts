
import * as XLSX from "xlsx"

export function exportToExcel(
  filename: string,
  rows: Record<string, unknown>[]
): void {
  if (!rows.length) {
    throw new Error("Tidak ada data barang untuk diexport.")
  }

  const worksheet = XLSX.utils.json_to_sheet(rows)

  const headers = Object.keys(rows[0])

  // Lebar kolom otomatis
  worksheet["!cols"] = headers.map((header) => {
    const maxLength = Math.max(
      header.length,
      ...rows.map((row) =>
        String(row[header] ?? "").length
      )
    )

    return {
      wch: Math.min(Math.max(maxLength + 4, 14), 40),
    }
  })

  // Filter tabel
  worksheet["!autofilter"] = {
    ref: `A1:${XLSX.utils.encode_col(headers.length - 1)}${rows.length + 1}`,
  }

  const workbook = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Data Barang"
  )

  XLSX.writeFile(workbook, filename, {
    bookType: "xlsx",
  })
}
