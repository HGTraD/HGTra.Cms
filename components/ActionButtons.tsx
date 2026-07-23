import { PencilLine, Search } from "lucide-react";

export default function ActionButtons() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <div className="grid gap-6 md:grid-cols-2">

        <button className="rounded-[28px] bg-gradient-to-r from-pink-200 to-pink-100 p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl">
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white p-4 shadow">
              <PencilLine size={42} className="text-pink-500" />
            </div>

            <div className="text-left">
              <h2 className="text-3xl font-bold text-pink-600">
                Đăng ký giữ chỗ
              </h2>

              <p className="mt-1 text-gray-600">
                Đăng ký để nhận số thứ tự
              </p>
            </div>
          </div>
        </button>

        <button className="rounded-[28px] bg-gradient-to-r from-sky-200 to-blue-100 p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl">
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white p-4 shadow">
              <Search size={42} className="text-blue-500" />
            </div>

            <div className="text-left">
              <h2 className="text-3xl font-bold text-blue-600">
                Tra cứu đơn
              </h2>

              <p className="mt-1 text-gray-600">
                Kiểm tra tiến độ đơn hàng
              </p>
            </div>
          </div>
        </button>

      </div>
    </section>
  );
}