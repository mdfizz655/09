"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { api, authApi } from "@/lib/axios";
import { toast } from "react-hot-toast";
import Image from "next/image";
import { FaUserFriends, FaMapMarkerAlt, FaCogs, FaGasPump } from "react-icons/fa";

export default function CarDetailsPage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const router = useRouter();

  const [car, setCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/cars/${id}`)
      .then((res) => { setCar(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!session) return router.push("/login");

    const bookingInfo = {
      carId: car._id,
      carName: car.name,
      price: car.dailyPrice,
      image: car.image,
      userEmail: session.user?.email,
      bookingDate: new Date().toLocaleDateString(),
      driverNeeded: e.target.driver.value,
      specialNote: e.target.note.value,
      status: "Confirmed",
    };

    try {
      const res = await authApi(session.accessToken).post("/bookings", bookingInfo);
      if (res.data.insertedId) {
        toast.success("Booked Successfully!");
        setIsModalOpen(false);
        router.push("/my-bookings");
      }
    } catch {
      toast.error("Booking failed. Please try again.");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center py-20">
        <div className="spinner" />
      </div>
    );

  if (!car)
    return <div className="text-center py-20 font-bold text-gray-500">Car not found!</div>;

  return (
    <div className="py-10 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-left">
        <div className="relative w-full h-[400px] rounded-[2rem] overflow-hidden shadow-2xl">
          <Image src={car.image} alt={car.name} fill className="object-cover" />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-black">{car.name}</h1>
          <p className="flex items-center gap-2 text-gray-500 font-bold">
            <FaMapMarkerAlt /> {car.location}
          </p>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-100 p-4 rounded-xl text-center">
              <FaUserFriends className="mx-auto text-blue-600 text-xl mb-1" />
              <p className="font-bold text-sm">{car.capacity} Seats</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-xl text-center">
              <FaCogs className="mx-auto text-blue-600 text-xl mb-1" />
              <p className="font-bold text-sm">Auto</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-xl text-center">
              <FaGasPump className="mx-auto text-blue-600 text-xl mb-1" />
              <p className="font-bold text-sm">Ready</p>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed">{car.description}</p>

          <div className="pt-6 border-t flex justify-between items-center">
            <p className="text-3xl font-black text-blue-600">${car.dailyPrice}/day</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-[2rem] w-full max-w-md shadow-2xl mx-4">
            <h2 className="text-2xl font-black mb-6">Confirm Booking</h2>
            <form onSubmit={handleBooking} className="space-y-4">
              <select name="driver" className="w-full p-3 border rounded-xl font-semibold outline-none focus:border-blue-500">
                <option value="No">No Driver</option>
                <option value="Yes">Need Driver (+$20/day)</option>
              </select>
              <textarea
                name="note"
                rows="3"
                placeholder="Special note (optional)..."
                className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 resize-none"
              />
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-gray-100 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
