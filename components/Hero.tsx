export default function Hero() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-6 py-24">

      {/* Trang trí */}

      {/* Mascot trái */}
      <div className="absolute left-0 top-20 hidden lg:block">
        <div className="flex h-[340px] w-[240px] items-center justify-center rounded-[40px] border-2 border-dashed border-pink-300 bg-pink-100/50">
          <span className="text-pink-400 font-bold">
            Mascot Left
          </span>
        </div>
      </div>

      {/* Mascot phải */}
      <div className="absolute right-0 top-20 hidden lg:block">
        <div className="flex h-[340px] w-[240px] items-center justify-center rounded-[40px] border-2 border-dashed border-sky-300 bg-sky-100/50">
          <span className="text-sky-400 font-bold">
            Mascot Right
          </span>
        </div>
      </div>

      {/* Nội dung */}
      <div className="mx-auto max-w-3xl text-center">

        <div className="inline-block rounded-full bg-white px-6 py-2 shadow-lg">
          <span className="font-bold tracking-[5px] text-pink-500">
            ✦ COMMISSION OPEN ✦
          </span>
        </div>

        <h1 className="mt-8 text-8xl font-black leading-none md:text-9xl">
          <span className="text-sky-500">HG</span>
          <span className="text-pink-500">Tra</span>
        </h1>

        <h2 className="mt-4 text-5xl font-black text-violet-500">
          Commission
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-gray-600">
          Chibi ◈ Design ◈ Merchandise
        
        </p>

      </div>
    </section>
  );
}