"use client";

import { useState } from "react";

type BookingModalProps = {
  open: boolean;
  onClose: () => void;
};

const API_URL =
  "https://script.google.com/macros/s/AKfycbx2NB1zqoXNwUx_7THTKD1idPp8pMPR3IKl5SkbImLdNSIChflVq_rmwEIeUwuoREA7/exec";

export default function BookingModal({
  open,
  onClose,
}: BookingModalProps) {
  const [orderType, setOrderType] = useState("Đơn lẻ");
  const [contactType, setContactType] = useState("Facebook");
  const [contactValue, setContactValue] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {

    if (!name.trim()) {
      alert("Vui lòng nhập tên.");
      return;
    }

    if (!email.trim()) {
      alert("Vui lòng nhập Email.");
      return;
    }

    if (!contactValue.trim()) {
      alert("Vui lòng nhập thông tin liên lạc.");
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          name,
          email,
          orderType,
          contactType,
          contact: contactValue,
        }),
      });

      const text = await response.text();

      const result = JSON.parse(text);

      if (result.success) {

        alert("💕 Đăng ký thành công!");

        setName("");
        setEmail("");
        setOrderType("Đơn lẻ");
        setContactType("Facebook");
        setContactValue("");

        onClose();

      } else {

        alert(result.error || "Có lỗi xảy ra.");

      }

    } catch (error) {

      console.error(error);
      alert("Không thể kết nối tới máy chủ.");

    } finally {

      setLoading(false);

    }

  };

  if (!open) return null;
  return (
  <>
    <div
      onClick={onClose}
      className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
    />

    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="relative w-full max-w-xl rounded-[36px] border border-white/70 bg-white/85 p-8 shadow-[0_20px_60px_rgba(255,170,210,.35)] backdrop-blur-xl">

        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-2xl text-pink-400 transition hover:rotate-90 hover:text-pink-500"
        >
          ✕
        </button>

        <div className="text-center">
          <p className="text-sm font-semibold tracking-[4px] text-pink-400">
            HGTRA COMMISSION
          </p>

          <h2 className="mt-3 text-3xl font-bold text-pink-600">
            Đăng ký giữ chỗ
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Khách yêu ơi, cho mình xin thông tin đặt đơn nha ^^
          </p>
        </div>

        <div className="mt-10 space-y-8">

          {/* Tên */}
          <div>
            <label className="mb-3 block font-bold text-gray-700">
              👤 Tên của bạn
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Hương Trà"
              className="w-full rounded-2xl border border-pink-200 bg-white px-5 py-4 outline-none transition focus:border-pink-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-bold text-gray-700">
              📩 Email
            </label>

            <p className="mt-1 mb-3 text-sm text-gray-500">
              Dùng để nhận mã tra cứu và nhận file thành phẩm.
              <br />
              Email sẽ không được hiển thị công khai.
            </p>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full rounded-2xl border border-pink-200 bg-white px-5 py-4 outline-none transition focus:border-pink-400"
            />
          </div>

          {/* Loại đơn */}
          <div>
            <label className="mb-3 block font-bold text-gray-700">
              📦 Loại đơn
            </label>

            <div className="flex gap-4">

              <button
                type="button"
                onClick={() => setOrderType("Đơn lẻ")}
                className={`rounded-full px-5 py-2 font-semibold transition ${
                  orderType === "Đơn lẻ"
                    ? "bg-pink-500 text-white shadow-lg"
                    : "bg-pink-100 text-pink-600 hover:bg-pink-200"
                }`}
              >
                Đơn lẻ
              </button>

              <button
                type="button"
                onClick={() => setOrderType("Đơn combo")}
                className={`rounded-full px-5 py-2 font-semibold transition ${
                  orderType === "Đơn combo"
                    ? "bg-sky-500 text-white shadow-lg"
                    : "bg-sky-100 text-sky-600 hover:bg-sky-200"
                }`}
              >
                Đơn combo
              </button>

            </div>
          </div>

          {/* Liên hệ */}
          <div>

            <label className="mb-3 block font-bold text-gray-700">
              🌐 Thông tin liên lạc
            </label>
<p className="mt-1 mb-3 text-sm text-gray-500">
              Nơi mình sẽ liên hệ với bạn để xác nhận đơn. 
              <br />
              Bạn nhớ mở quyền liên hệ để tránh sót đơn nha!!!
            </p>
            <div className="grid grid-cols-3 gap-3">

              {[
                "Facebook",
                "Instagram",
                "Threads",
                "TikTok",
                "Discord",
              ].map((item) => (

                <button
                  key={item}
                  type="button"
                  onClick={() => setContactType(item)}
                  className={`rounded-full py-2 font-medium transition ${
                    contactType === item
                      ? "bg-pink-500 text-white shadow-lg"
                      : "bg-pink-50 hover:bg-pink-100"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

            <input
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              className="mt-4 w-full rounded-2xl border border-pink-200 bg-white px-5 py-4 outline-none transition focus:border-pink-400"
              placeholder={
                contactType === "Facebook"
                  ? "https://facebook.com/..."
                  : contactType === "Instagram"
                  ? "https://instagram.com/..."
                  : contactType === "Threads"
                  ? "https://threads.net/..."
                  : contactType === "TikTok"
                  ? "https://tiktok.com/@..."
                  : "username hoặc username#1234"
              }
            />

          </div>

        </div>

        <div className="mt-10 text-center">

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-full bg-gradient-to-r from-pink-400 to-pink-500 px-10 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl disabled:opacity-50"
          >
            {loading ? "Đang gửi..." : "Gửi đăng ký"}
          </button>

          <p className="mt-6 text-sm text-gray-500">
            💕 Mình sẽ sớm liên hệ với bạn trong vòng vài ngày tới!
            <br />
            Cảm ơn bạn đã tin tưởng HGTra 💕
          </p>

        </div>

      </div>
    </div>
  </>
);
}