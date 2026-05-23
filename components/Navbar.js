"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = (path) =>
    pathname === path
      ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1"
      : "text-gray-700 hover:text-blue-600 font-semibold transition-all";

  const links = (
    <>
      <Link href="/" className={linkClass("/")}>Home</Link>
      <Link href="/cars" className={linkClass("/cars")}>Explore Cars</Link>
      {session && (
        <>
          <Link href="/add-car" className={linkClass("/add-car")}>Add Car</Link>
          <Link href="/my-bookings" className={linkClass("/my-bookings")}>My Bookings</Link>
          <Link href="/my-added-cars" className={linkClass("/my-added-cars")}>My Added Cars</Link>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-black tracking-tighter text-blue-700">
            DRIVE<span className="text-gray-900">FLEET</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">{links}</div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-gray-900 leading-tight">
                    {session.user?.name || "User"}
                  </p>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="text-[10px] font-bold text-red-500 uppercase tracking-wider hover:underline"
                  >
                    Logout
                  </button>
                </div>
                <Image
                  src={session.user?.image || "https://i.ibb.co/mJR9nkv/user.png"}
                  alt="profile"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-blue-500 object-cover shadow-sm"
                />
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
              >
                Login
              </Link>
            )}

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-700"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-inner">
          {links}
        </div>
      )}
    </nav>
  );
}
