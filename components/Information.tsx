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
  },
  {
    title: "Sample",
    desc: "Các sản phẩm đã thực hiện.",
    icon: Image,
    color: "text-sky-500",
    bg: "bg-sky-100",
  },
  {
    title: "Điều khoản",
    desc: "Quy định commission và thanh toán.",
    icon: FileText,
    color: "text-amber-500",
    bg: "bg-yellow-100",
  },
  {
    title: "FAQ",
    desc: "Câu hỏi thường gặp.",
    icon: CircleHelp,
    color: "text-violet-500",
    bg: "bg-violet-100",
  },
];

export default function Information() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-10 text-center text-4xl font-bold text-sky-500">
        📋 Thông tin
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {infos.map((info) => {
          const Icon = info.icon;

          return (
            <button
              key={info.title}
              className="rounded-[28px] bg-white p-8 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className={`mb-6 inline-flex rounded-2xl p-4 ${info.bg}`}>
                <Icon size={36} className={info.color} />
              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                {info.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {info.desc}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}