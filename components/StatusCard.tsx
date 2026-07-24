"use client";

import { useEffect, useState } from "react";

const API_URL =
  "https://script.google.com/macros/s/AKfycbx2NB1zqoXNwUx_7THTKD1idPp8pMPR3IKl5SkbImLdNSIChflVq_rmwEIeUwuoREA7/exec";

type StatusData = {
  CurrentWorking: string;
  TotalOrders: string;
  QueueText: string;
  NextOpen: string;
  QueueStatus: string;
  UpdateDate: string;
};

export default function StatusCard() {
  const [status, setStatus] = useState<StatusData>({
    CurrentWorking: "000",
    TotalOrders: "000",
    QueueText: "Đang tải...",
    NextOpen: "--/--/----",
    QueueStatus: "Đang tải...",
    UpdateDate: "--/--/----",
  });

  useEffect(() => {
    const loadStatus = async () => {
      try {
        const response = await fetch(
          `${API_URL}?action=status&t=${Date.now()}`,
          {
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!result.success || !result.data) return;

        setStatus({
          CurrentWorking: String(result.data.CurrentWorking ?? "000"),
          TotalOrders: String(result.data.TotalOrders ?? "000"),
          QueueText: String(result.data.QueueText ?? ""),
          NextOpen: String(result.data.NextOpen ?? ""),
          QueueStatus: String(result.data.QueueStatus ?? ""),
          UpdateDate: String(result.data.UpdateDate ?? ""),
        });
      } catch (err) {
        console.error(err);
      }
    };

    loadStatus();
  }, []);

  return (
    <section className="mx-auto mt-10 max-w-6xl px-6">
      <div className="overflow-hidden rounded-[40px] border border-white/60 bg-white/75 shadow-2xl backdrop-blur-xl">

        <div className="grid md:grid-cols-2">

          {/* Queue */}

          <div className="bg-gradient-to-br from-pink-50 to-white p-12 text-center">

            <p className="font-semibold uppercase tracking-[6px] text-pink-400">
              Current Queue
            </p>

            <div className="mt-8">

              <p className="text-lg font-semibold text-pink-500">
                🌸 Đang xử lý đến đơn:
              </p>

              <div className="mt-3 text-7xl font-black text-pink-500">
                #{status.CurrentWorking.padStart(3, "0")}
              </div>

            </div>

            <div className="my-8 h-px bg-pink-200" />

            <div>

              <p className="text-lg font-semibold text-sky-500">
                📦 Số đơn đã nhận:
              </p>

              <div className="mt-3 text-6xl font-black text-sky-500">
                #{status.TotalOrders.padStart(3, "0")}
              </div>

            </div>

            <p className="mt-8 whitespace-pre-line text-gray-500">
              {status.QueueStatus}
              {"\n"}
              Cập nhật: {status.UpdateDate}
            </p>

          </div>

          {/* Next Open */}

          <div className="bg-gradient-to-br from-sky-50 to-white p-12 text-center">

            <p className="font-semibold uppercase tracking-[6px] text-sky-500">
              Next Open
            </p>

            <div className="mt-6 text-6xl font-black text-sky-500">
              {status.NextOpen}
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