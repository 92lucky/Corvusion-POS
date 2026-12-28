
import Image from "next/image";

export default function Features() {
  return (
    <section id="features" className="bg-white px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Image
          src="/images/landing/jenis-usaha.png"
          alt="Corvusion-POS untuk apotek dan berbagai jenis usaha retail"
          width={1536}
          height={1024}
          priority
          sizes="(max-width: 1180px) 100vw, 1152px"
          className="h-auto w-full rounded-2xl"
        />
      </div>
    </section>
  );
}
