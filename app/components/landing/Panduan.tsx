
"use client";

import { useState } from "react";
import Link from "next/link";

const articles = [
  {
    id: "barang",
    category: "MANAJEMEN INVENTARIS",
    title: "Mengelola Barang",
    description:
      "Pelajari cara menambahkan produk, mengatur informasi barang, dan menjaga data persediaan tetap terorganisir.",
    sections: [
      {
        title: "Menambahkan barang baru",
        content:
          "Tambahkan produk melalui halaman Pengelolaan Barang. Lengkapi informasi produk agar mudah dikenali dan digunakan saat transaksi.",
        steps: [
          "Buka menu Pengelolaan Barang.",
          "Pilih tombol Tambah Barang.",
          "Masukkan nama produk dan barcode jika tersedia.",
          "Pilih kategori dan satuan produk.",
          "Isi harga modal, harga jual, dan stok awal.",
          "Simpan data produk.",
        ],
      },
      {
        title: "Mengelola informasi barang",
        content:
          "Informasi produk dapat diperbarui ketika terjadi perubahan harga, kategori, satuan, maupun informasi lainnya.",
        steps: [
          "Cari produk melalui daftar barang.",
          "Buka informasi produk yang ingin diperbarui.",
          "Ubah data yang diperlukan.",
          "Simpan perubahan.",
        ],
      },
    ],
  },
  {
    id: "kasir",
    category: "TRANSAKSI",
    title: "Menggunakan Kasir",
    description:
      "Panduan menjalankan transaksi penjualan, mengelola keranjang belanja, dan menyelesaikan pembayaran.",
    sections: [
      {
        title: "Memulai transaksi",
        content:
          "Halaman Kasir digunakan untuk mencatat penjualan barang kepada pelanggan.",
        steps: [
          "Buka menu Kasir.",
          "Cari produk menggunakan nama atau barcode.",
          "Tambahkan produk ke keranjang.",
          "Sesuaikan jumlah barang yang dibeli.",
          "Periksa daftar belanja sebelum pembayaran.",
        ],
      },
      {
        title: "Memproses pembayaran",
        content:
          "Setelah keranjang belanja sesuai, lanjutkan ke proses pembayaran.",
        steps: [
          "Pilih metode pembayaran yang tersedia.",
          "Masukkan jumlah pembayaran sesuai ketentuan.",
          "Periksa kembali total transaksi.",
          "Konfirmasi pembayaran.",
          "Cetak struk jika diperlukan.",
        ],
      },
    ],
  },
  {
    id: "pembelian",
    category: "PENGELOLAAN STOK",
    title: "Mencatat Pembelian",
    description:
      "Dokumentasikan pembelian barang dari supplier dan perbarui persediaan usaha.",
    sections: [
      {
        title: "Membuat transaksi pembelian",
        content:
          "Gunakan menu Pembelian untuk mencatat barang yang masuk dari supplier.",
        steps: [
          "Buka menu Pembelian.",
          "Pilih supplier.",
          "Tambahkan barang yang dibeli.",
          "Masukkan jumlah dan harga pembelian.",
          "Periksa total pembelian.",
          "Simpan transaksi.",
        ],
      },
    ],
  },
  {
    id: "laporan",
    category: "ANALISIS USAHA",
    title: "Memahami Laporan",
    description:
      "Gunakan laporan untuk memantau aktivitas penjualan, pembelian, keuangan, dan persediaan.",
    sections: [
      {
        title: "Melihat laporan usaha",
        content:
          "Corvusion-POS menyediakan beberapa kategori laporan untuk membantu pemilik usaha memahami aktivitas operasional.",
        steps: [
          "Buka menu Laporan.",
          "Pilih kategori laporan yang ingin dilihat.",
          "Tentukan periode laporan jika tersedia.",
          "Periksa ringkasan dan rincian data.",
        ],
      },
    ],
  },
  {
    id: "pengguna",
    category: "PENGELOLAAN AKUN",
    title: "Mengelola Pengguna",
    description:
      "Pelajari pengaturan akses pengguna untuk membantu mengelola operasional bersama karyawan.",
    sections: [
      {
        title: "Mengundang karyawan",
        content:
          "Pemilik usaha dapat memberikan akses kepada karyawan sesuai sistem undangan yang tersedia.",
        steps: [
          "Masuk menggunakan akun pemilik.",
          "Buka pengaturan anggota.",
          "Masukkan email karyawan yang akan diundang.",
          "Kirim undangan.",
          "Karyawan mengikuti proses penerimaan undangan.",
        ],
      },
    ],
  },
];

export default function Panduan() {
  const [activeArticle, setActiveArticle] = useState("barang");

  const article = articles.find(
    (item) => item.id === activeArticle,
  )!;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}

      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="text-xl font-extrabold tracking-tight">
            <span className="text-violet-600">Corvusion</span>
            <span className="text-slate-400">-POS</span>
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-violet-600"
            >
              <span>←</span>
              Kembali
            </Link>

            <Link
              href="/login"
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
            >
              Masuk
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="border-b border-slate-200 px-6 py-8 lg:min-h-[calc(100vh-64px)] lg:border-r lg:border-b-0">
          <p className="mb-4 text-xs font-semibold tracking-wider text-slate-400">
            DOKUMENTASI
          </p>

          <nav className="space-y-1">
            {articles.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveArticle(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  activeArticle === item.id
                    ? "bg-violet-50 font-semibold text-violet-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.title}
              </button>
            ))}
          </nav>

          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              Butuh aplikasi?
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Mulai kelola operasional usaha menggunakan Corvusion-POS.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block text-xs font-semibold text-violet-600 hover:text-violet-700"
            >
              Mulai sekarang →
            </Link>
          </div>
        </aside>

        {/* Article */}
        <main className="px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
          <article className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-violet-600">
              {article.category}
            </p>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {article.title}
            </h1>

            <p className="mt-5 text-base leading-8 text-slate-500">
              {article.description}
            </p>

            <div className="my-10 border-t border-slate-200" />

            <div className="space-y-12">
              {article.sections.map((section, index) => (
                <section key={section.title}>
                  <h2 className="text-xl font-semibold text-slate-900">
                    {index + 1}. {section.title}
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {section.content}
                  </p>

                  <ol className="mt-6 space-y-4">
                    {section.steps.map((step, stepIndex) => (
                      <li
                        key={step}
                        className="flex gap-4 text-sm leading-7 text-slate-700"
                      >
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-50 text-xs font-semibold text-violet-700">
                          {stepIndex + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>

            <div className="mt-16 border-t border-slate-200 pt-6">
              <p className="text-xs text-slate-400">
                Dokumentasi Corvusion-POS
              </p>
            </div>
          </article>
        </main>
      </div>
    </div>
  );
}
