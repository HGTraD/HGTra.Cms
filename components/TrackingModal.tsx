"use client";

import { useState } from "react";

type TrackingModalProps = {
  open: boolean;
  onClose: () => void;
};

const API_URL =
  "https://script.google.com/macros/s/AKfycbx2NB1zqoXNwUx_7THTKD1idPp8pMPR3IKl5SkbImLdNSIChflVq_rmwEIeUwuoREA7/exec";

type OrderData = {
  name: string;
  email: string;
  date: string;
  orderType: string;
  contactType: string;
  contact: string;
  status: string;
  note: string;
};

export default function TrackingModal({
  open,
  onClose,
}: TrackingModalProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OrderData | null>(null);

  const handleSearch = async () => {
    if (!email.trim()) {
      alert("Vui lòng nhập Email.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}?action=lookup&email=${encodeURIComponent(email)}`
      );

      const data = await response.json();

      if (data.success) {
        setResult(data.data);
      } else {
        setResult(null);
        alert(data.error || "Không tìm thấy đơn.");
      }
    } catch (err) {
      console.error(err);
      alert("Không thể kết nối tới máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "Chờ liên hệ":
        return "bg-yellow-100 text-yellow-700";
      case "Đang sketch":
        return "bg-sky-100 text-sky-700";
      case "Đang line":
        return "bg-violet-100 text-violet-700";
      case "Đang tô màu":
        return "bg-pink-100 text-pink-700";
      case "Hoàn thành":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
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

        <div className="relative w-full max-w-xl rounded-[36px] border border-white/70 bg-white/85 p-8 shadow-[0_20px_60px_rgba(180,220,255,.35)] backdrop-blur-xl">

          <button
            onClick={onClose}
            className="absolute right-5 top-5 text-2xl text-sky-400 hover:text-sky-500"
          >
            ✕
          </button>

          <div className="text-center">

            <p className="text-sm font-semibold tracking-[4px] text-sky-400">
              HT COMMISSION
            </p>

            <h2 className="mt-3 text-3xl font-bold text-sky-600">
              Tra cứu đơn hàng
            </h2>

            <p className="mt-4 text-gray-600">
              Nhập Email đã đăng ký để xem tiến độ đơn.
            </p>

          </div>

          <div className="mt-8">

            <label className="mb-3 block font-bold text-gray-700">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full rounded-2xl border border-sky-200 px-5 py-4 outline-none transition focus:border-sky-400"
            />

          </div>

          <div className="mt-8 text-center">

            <button
              onClick={handleSearch}
              disabled={loading}
              className="rounded-full bg-gradient-to-r from-sky-400 to-sky-500 px-10 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 disabled:opacity-50"
            >
              {loading ? "Đang tra cứu..." : "Tra cứu"}
            </button>

          </div>          {result && (
            <div className="mt-10 rounded-3xl border border-sky-100 bg-sky-50/50 p-6">

              <h3 className="mb-6 text-center text-2xl font-bold text-sky-600">
                Thông tin đơn hàng
              </h3>

              <div className="space-y-4">

                <InfoRow
                  label="👤 Tên"
                  value={result.name}
                />

                <InfoRow
                  label="📦 Loại đơn"
                  value={result.orderType}
                />

                <InfoRow
                  label="📅 Ngày đặt"
                  value={result.date}
                />

                <div className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm">

                  <span className="font-semibold text-gray-500">
                    📍 Trạng thái
                  </span>

                  <span
                    className={`rounded-full px-4 py-2 text-sm font-bold ${statusColor(
                      result.status
                    )}`}
                  >
                    {result.status}
                  </span>

                </div>

                <InfoRow
                  label="📝 Ghi chú"
                  value={result.note || "-"}
                />

              </div>

            </div>
          )}

        </div>

      </div>
    </>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({
  label,
  value,
}: InfoRowProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm">

      <span className="font-semibold text-gray-500">
        {label}
      </span>

      <span className="max-w-[55%] text-right font-bold text-gray-700 break-words">
        {value}
      </span>

    </div>
  );
}