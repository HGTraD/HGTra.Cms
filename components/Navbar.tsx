import { Lock } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 mx-auto mt-4 w-[95%] max-w-7xl rounded-full border border-white/50 bg-white/70 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between px-8 py-4">

        <div>
          <h1 className="text-3xl font-black">
            <span className="text-sky-500">HG</span>
            <span className="text-pink-500">Tra</span>
          </h1>

          <p className="-mt-1 text-sm font-semibold tracking-wider text-violet-500">
            COMMISSION
          </p>
        </div>

        <nav className="hidden items-center gap-8 text-[15px] font-semibold text-gray-600 md:flex">
          <a className="transition hover:text-pink-500" href="#">
            Trang chủ
          </a>

          <a className="transition hover:text-pink-500" href="#">
Giữ chỗ          </a>

          <a className="transition hover:text-pink-500" href="#">
            Tra cứu
          </a>

          <a className="transition hover:text-pink-500" href="#">
            Bảng giá
          </a>

          <a className="transition hover:text-pink-500" href="#">
            Liên hệ
          </a>
        </nav>

        <button className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-pink-500 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105">
          <Lock size={18} />
          Admin
        </button>

      </div>
    </header>
  );
}