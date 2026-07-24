import {
  DollarSign,
  Image,
  FileText,
  CircleHelp,
} from "lucide-react";

const infos = [
  {
    title: "Bảng giá",
    desc: "Xem giá commission và các gói dịch vụ.",
    icon: DollarSign,
    color: "text-green-500",
    bg: "bg-green-100",
    glow: "hover:shadow-green-200/70",
  },
  {
    title: "Sample",
    desc: "Các sản phẩm đã thực hiện.",
    icon: Image,
    color: "text-sky-500",
    bg: "bg-sky-100",
    glow: "hover:shadow-sky-200/70",
  },
  {
    title: "Điều khoản",
    desc: "Quy định commission và thanh toán.",
    icon: FileText,
    color: "text-amber-500",
    bg: "bg-yellow-100",
    glow: "hover:shadow-yellow-200/70",
  },
  {
    title: "FAQ",
    desc: "Câu hỏi thường gặp.",
    icon: CircleHelp,
    color: "text-violet-500",
    bg: "bg-violet-100",
    glow: "hover:shadow-violet-200/70",
  },
];

export default function Information() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-10 text-center text-4xl font-bold text-sky-500 drop-shadow-sm">
        📋 Thông tin
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {infos.map((info) => {
          const Icon = info.icon;

          return (
            <button
              key={info.title}
              className={`
                group
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-white/70
                bg-white/80
                p-8
                backdrop-blur-md
                shadow-xl
                transition-all
                duration-500
                hover:-translate-y-3
                hover:scale-[1.03]
                hover:shadow-2xl
                ${info.glow}
              `}
            >
              {/* Ánh sáng chạy */}
              <div
                className="
                  absolute
                  inset-0
                  -translate-x-full
                  bg-gradient-to-r
                  from-transparent
                  via-white/40
                  to-transparent
                  group-hover:translate-x-full
                  transition-transform
                  duration-1000
                "
              />

              {/* Glow nền */}
              <div
                className="
                  absolute
                  -right-10
                  -top-10
                  h-28
                  w-28
                  rounded-full
                  bg-white/40
                  blur-3xl
                "
              />

              {/* Icon */}
              <div
                className={`
                  relative
                  mb-6
                  inline-flex
                  rounded-2xl
                  p-4
                  ${info.bg}
                  transition-all
                  duration-500
                  group-hover:rotate-6
                  group-hover:scale-110
                  group-hover:-translate-y-1
                `}
              >
                <Icon
                  size={36}
                  className={`${info.color} transition-transform duration-500 group-hover:scale-110`}
                />
              </div>

              <h3 className="relative text-2xl font-bold text-gray-800 transition-colors group-hover:text-sky-500">
                {info.title}
              </h3>

              <p className="relative mt-3 text-gray-600 leading-relaxed">
                {info.desc}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}