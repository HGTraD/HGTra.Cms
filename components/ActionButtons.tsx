"use client";

import { useState } from "react";
import { PencilLine, Search } from "lucide-react";

import BookingModal from "./BookingModal";
import TrackingModal from "./TrackingModal";

export default function ActionButtons() {
  const [openBooking, setOpenBooking] = useState(false);
  const [openTracking, setOpenTracking] = useState(false);

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-6 md:grid-cols-2">

          {/* Đăng ký giữ chỗ */}
          <button
            onClick={() => setOpenBooking(true)}
            className="rounded-[28px] bg-gradient-to-r from-pink-200 to-pink-100 p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex items-center gap-5">

              <div className="rounded-2xl bg-white p-4 shadow">
                <PencilLine
                  size={42}
                  className="text-pink-500"
                />
              </div>

              <div className="text-left">
                <h2 className="mt-3 text-3xl font-bold text-pink-600">
                  Đăng ký giữ chỗ
                </h2>

                <p className="mt-1 text-gray-600">
                  Đăng ký để nhận số thứ tự
                </p>
              </div>

            </div>
          </button>

          {/* Tra cứu đơn */}
          <button
            onClick={() => setOpenTracking(true)}
            className="rounded-[28px] bg-gradient-to-r from-sky-200 to-blue-100 p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex items-center gap-5">

              <div className="rounded-2xl bg-white p-4 shadow">
                <Search
                  size={42}
                  className="text-blue-500"
                />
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

      {/* Giữ nguyên Booking */}
      <BookingModal
        open={openBooking}
        onClose={() => setOpenBooking(false)}
      />

      {/* Bổ sung Tracking */}
      <TrackingModal
        open={openTracking}
        onClose={() => setOpenTracking(false)}
      />
    </>
  );
}