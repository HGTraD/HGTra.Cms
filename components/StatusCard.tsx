export default function StatusCard() {
  return (
    <section className="mx-auto mt-10 max-w-6xl animate-[fadeIn_.8s_ease] px-6">
      <div className="overflow-hidden rounded-[40px] border border-white/60 bg-white/75 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,190,220,.25)]">

        <div className="grid md:grid-cols-2">

          {/* Queue */}

          <div className="bg-gradient-to-br from-pink-50 to-white p-12 text-center">

            <p className="font-semibold uppercase tracking-[6px] text-pink-400">
              Current Queue
            </p>

            <div className="relative mx-auto mt-6 inline-block overflow-hidden rounded-full bg-pink-100 px-6 py-3 font-semibold text-pink-600">

              <span className="relative z-10">
                ✨ Đang nhận đến khách số:
              </span>

              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent animate-[shimmer_3.5s_linear_infinite]" />

            </div>

            <div className="mt-6 animate-[breath_3s_ease-in-out_infinite] text-8xl font-black text-pink-500 drop-shadow-sm">
              #000
            </div>

            <p className="mt-6 whitespace-pre-line text-gray-500">
              HIỆN CHƯA MỞ ĐƠN{"\n"}
              Cập nhật: 24/07/2026
            </p>

          </div>

          {/* Next Open */}

          <div className="bg-gradient-to-br from-sky-50 to-white p-12 text-center">

            <p className="font-semibold uppercase tracking-[6px] text-sky-500">
              Next Open
            </p>

            <div className="mt-6 text-6xl font-black text-sky-500 transition duration-500 hover:scale-105">
              01/08/2026
            </div>

            <div className="mt-8 inline-block rounded-full bg-sky-100 px-6 py-3 font-semibold text-sky-600 transition duration-300 hover:bg-sky-200">
              Dự kiến mở slot
            </div>

            <p className="mt-6 text-gray-500">
              Có thể thay đổi theo tiến độ
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
