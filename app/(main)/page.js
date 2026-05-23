import { api } from "@/lib/axios";
import CarCard from "@/components/CarCard";
import Link from "next/link";
import { FaShieldAlt, FaHeadset, FaWallet } from "react-icons/fa";

// Server Component — data server side fetch হবে
async function getCars() {
  try {
    const res = await api.get("/cars");
    return res.data.slice(0, 6);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const cars = await getCars();

  return (
    <div className="pb-20">
      {/* Banner */}
      <div className="relative w-full h-[450px] md:h-[550px] flex items-center justify-center bg-gray-900 rounded-[2rem] overflow-hidden my-8 shadow-2xl">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Car"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Drive Your Dream <span className="text-blue-500">Journey</span> Today
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Affordable, reliable, and luxury cars at your fingertips. Rent the best vehicles for your next trip.
          </p>
          <Link
            href="/cars"
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-blue-500/20"
          >
            Explore Cars
          </Link>
        </div>
      </div>

      {/* Available Fleet */}
      <section className="py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">Available Fleet</h2>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-50 rounded-[3rem] px-8 my-20 text-center">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Why Choose DriveFleet?</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            We provide the best car rental experience with premium vehicles and top-notch security.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: <FaShieldAlt />, title: "Fully Insured", desc: "Every rental includes comprehensive insurance for your peace of mind." },
            { icon: <FaWallet />, title: "Best Price Guarantee", desc: "Find a lower price? We will match it plus give you an extra discount." },
            { icon: <FaHeadset />, title: "24/7 Roadside Support", desc: "Our dedicated team is always ready to help you anywhere, anytime." },
          ].map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:-translate-y-2 transition-all">
              <div className="text-4xl text-blue-600 mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-10 rounded-[2rem] text-white flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-4">Weekend Special: 15% Off</h3>
            <p className="mb-6 opacity-90">Plan your weekend getaway and save big on all SUV and Sedan rentals.</p>
            <button className="bg-white text-blue-600 w-fit px-6 py-2.5 rounded-xl font-bold hover:bg-gray-100 transition-all">
              Claim Discount
            </button>
          </div>
          <div className="bg-gray-900 p-10 rounded-[2rem] text-white flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-4">Long Term Rental Deals</h3>
            <p className="mb-6 opacity-90">Rent a car for more than a week and get free delivery and pickup at your doorstep.</p>
            <button className="bg-blue-600 text-white w-fit px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
