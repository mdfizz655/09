"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { api, authApi } from "@/lib/axios";
import { toast } from "react-hot-toast";

export default function UpdateCarPage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const router = useRouter();
  const [car, setCar] = useState(null);

  useEffect(() => {
    api.get(`/cars/${id}`).then((res) => setCar(res.data)).catch(console.error);
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedData = {
      name: e.target.name.value,
      dailyPrice: parseFloat(e.target.price.value),
      type: e.target.type.value,
      location: e.target.location.value,
      description: e.target.desc.value,
      image: e.target.image.value,
    };

    try {
      const res = await authApi(session.accessToken).put(`/cars/${id}`, updatedData);
      if (res.data.modifiedCount > 0 || res.data.matchedCount > 0) {
        toast.success("Car updated!");
        router.push("/my-added-cars");
      }
    } catch {
      toast.error("Update failed.");
    }
  };

  if (!car)
    return (
      <div className="flex justify-center py-20">
        <div className="spinner" />
      </div>
    );

  return (
    <div className="py-10 max-w-2xl mx-auto px-4 text-left">
      <div className="bg-white p-8 rounded-[2rem] shadow-2xl border">
        <h2 className="text-2xl font-black mb-6 text-gray-900">Update Vehicle</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Car Name</label>
            <input
              type="text"
              name="name"
              defaultValue={car.name}
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 font-medium"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Price Per Day ($)</label>
            <input
              type="number"
              name="price"
              defaultValue={car.dailyPrice}
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 font-medium"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Type</label>
            <select
              name="type"
              defaultValue={car.type}
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 font-medium"
            >
              <option>SUV</option>
              <option>Sedan</option>
              <option>Hatchback</option>
              <option>Luxury</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Location</label>
            <input
              type="text"
              name="location"
              defaultValue={car.location}
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 font-medium"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Image URL</label>
            <input
              type="text"
              name="image"
              defaultValue={car.image}
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 font-medium"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Description</label>
            <textarea
              name="desc"
              defaultValue={car.description}
              rows="3"
              className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 resize-none font-medium"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-lg hover:bg-blue-700 transition-all"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
