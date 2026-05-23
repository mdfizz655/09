"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { authApi } from "@/lib/axios";

export default function MyBookingsPage() {
  const { data: session } = useSession();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.email) {
      authApi(session.accessToken)
        .get(`/my-bookings/${session.user.email}`)
        .then((res) => { setBookings(res.data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [session]);

  if (loading)
    return (
      <div className="flex justify-center py-20">
        <div className="spinner" />
      </div>
    );

  return (
    <div className="py-10 px-4">
      <h2 className="text-3xl font-black mb-8 text-left">
        My Bookings{" "}
        <span className="text-blue-600">({bookings.length})</span>
      </h2>

      {bookings.length === 0 ? (
        <p className="text-center py-20 text-gray-400 italic text-lg">No bookings found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white p-6 rounded-[2rem] shadow-lg border border-gray-100 flex flex-col text-left hover:shadow-xl transition-all"
            >
              <div className="relative w-full h-40 rounded-xl overflow-hidden mb-4">
                <Image src={booking.image} alt={booking.carName} fill className="object-cover" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">{booking.carName}</h3>
              <p className="text-sm text-gray-400 mt-1">Date: {booking.bookingDate}</p>
              {booking.driverNeeded === "Yes" && (
                <p className="text-sm text-orange-500 font-semibold mt-1">🚗 Driver included</p>
              )}
              <p className="text-sm text-blue-600 font-bold mt-2">${booking.price}/day</p>
              <span className="mt-3 bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold w-fit">
                {booking.status}
              </span>
              {booking.specialNote && (
                <p className="text-xs text-gray-500 mt-2 italic">"{booking.specialNote}"</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
