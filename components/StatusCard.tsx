export default function StatusCard() {
  return (
    <section className="mx-auto mt-10 max-w-6xl px-6">
      <div className="overflow-hidden rounded-[40px] bg-white shadow-2xl">

        <div className="grid md:grid-cols-2">

          <div className="bg-gradient-to-br from-pink-50 to-white p-12 text-center">

           <p className="font-semibold uppercase tracking-[6px] text-pink-400">
  Current Queue
</p>

<div className="mt-6 inline-block rounded-full bg-pink-100 px-6 py-3 font-semibold text-pink-600">
  ✨ Đang nhận đến khách số:
</div>

<div className="mt-6 text-8xl font-black text-pink-500">
  #028
</div>
            <p className="mt-6 text-gray-500">
              Cập nhật: 24/07/2026
            </p>

          </div>

          <div className="bg-gradient-to-br from-sky-50 to-white p-12 text-center">

            <p className="font-semibold uppercase tracking-[6px] text-sky-500">
              Next Open
            </p>

            <div className="mt-6 text-7xl">
              📅
            </div>

            <div className="mt-6 text-6xl font-black text-sky-500">
              20/08/2026
            </div>

            <div className="mt-8 inline-block rounded-full bg-sky-100 px-6 py-3 font-semibold text-sky-600">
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