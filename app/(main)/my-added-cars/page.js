"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { authApi } from "@/lib/axios";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { FaEdit, FaTrashAlt } from "react-icons/fa";

export default function MyAddedCarsPage() {
  const { data: session } = useSession();
  const [myCars, setMyCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.email) {
      authApi(session.accessToken)
        .get(`/my-cars/${session.user.email}`)
        .then((res) => { setMyCars(res.data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [session]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Delete this car listing?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        authApi(session.accessToken)
          .delete(`/cars/${id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              toast.success("Car deleted!");
              setMyCars(myCars.filter((car) => car._id !== id));
            }
          });
      }
    });
  };

  if (loading)
    return (
      <div className="flex justify-center py-20">
        <div className="spinner" />
      </div>
    );

  return (
    <div className="py-10 px-4">
      <h2 className="text-3xl font-black mb-8 text-left text-gray-900">My Listed Cars</h2>

      {myCars.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl font-bold">No cars listed yet.</p>
          <Link href="/add-car" className="mt-4 inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
            Add Your First Car
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow-xl border">
          <table className="w-full text-left">
            <thead className="bg-gray-100 font-bold text-gray-700">
              <tr>
                <th className="p-4">Image</th>
                <th className="p-4">Name</th>
                <th className="p-4">Price/Day</th>
                <th className="p-4">Type</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {myCars.map((car) => (
                <tr key={car._id} className="border-b hover:bg-gray-50 transition-all">
                  <td className="p-4">
                    <div className="relative w-16 h-12 rounded overflow-hidden">
                      <Image src={car.image} alt={car.name} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="p-4 font-bold">{car.name}</td>
                  <td className="p-4 font-bold text-blue-600">${car.dailyPrice}</td>
                  <td className="p-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                      {car.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-3">
                      <Link
                        href={`/update-car/${car._id}`}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-1 hover:bg-blue-700 transition-all"
                      >
                        <FaEdit /> EDIT
                      </Link>
                      <button
                        onClick={() => handleDelete(car._id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-1 hover:bg-red-600 transition-all"
                      >
                        <FaTrashAlt /> DELETE
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
