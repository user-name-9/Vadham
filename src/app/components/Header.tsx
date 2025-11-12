"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";



export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <div className="relative flex items-center justify-between px-4 py-3 md:py-4 md:px-8">

        {/* LEFT SIDE — SHOP DROPDOWN */}
        <div className="flex items-center space-x-2">
          {/* Hamburger Icon for mobile */}
          <button
            className="md:hidden p-2 rounded hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-yellow-700"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>

          {/* SHOP DROPDOWN for desktop */}
          <div className="hidden md:block relative group">
            <button className="flex items-center gap-1 text-[#AB8744] font-medium hover:text-yellow-700 uppercase">
              SHOP
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div className="absolute left-0 mt-2 hidden group-hover:block bg-white shadow-lg rounded-lg p-4 w-56">
              <ul className="space-y-2 text-sm text-gray-700">
                <li><Link href="#" className="hover:text-yellow-700 block">Featured Collections</Link></li>
                <li><Link href="#" className="hover:text-yellow-700 block">By Tea Type</Link></li>
                <li><Link href="#" className="hover:text-yellow-700 block">By Tea Form</Link></li>
                <li><Link href="#" className="hover:text-yellow-700 block">Single Estate Teas</Link></li>
                <li><Link href="#" className="hover:text-yellow-700 block">Teaware</Link></li>
                <li><Link href="#" className="hover:text-yellow-700 block">Gifts</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* CENTER — LOGO */}
        <Link
          href="/"
          className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center"
        >
          <Image
            src="/vadham.png"
            alt="Logo"
            width={140}
            height={40}
            priority
          />
        </Link>

        {/* RIGHT SIDE — ICONS */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Search */}
          <button>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#AB8744" className="w-6 h-6">
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
            </svg>
          </button>

          {/* Account */}
          <button>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#AB8744" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2.5 0 4.5-2 4.5-4.5S14.5 3 12 3 7.5 5 7.5 7.5 9.5 12 12 12zm0 0c-4 0-7 2-7 5v2h14v-2c0-3-3-5-7-5z" />
            </svg>
          </button>

          {/* Cart */}
          <button className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#AB8744" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.4 12.6a2 2 0 0 0 2 1.4h7.2a2 2 0 0 0 2-1.6L21 6H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
            </svg>
            {/* Cart Badge */}
            <span className="absolute -top-2 -right-2 bg-green-900 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">5</span>
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      {mobileOpen && (
        <div className="md:hidden flex flex-col bg-white border-t border-gray-200">
          <Link href="#" className="px-4 py-3 border-b hover:bg-gray-50">SHOP</Link>
          <div className="flex items-center gap-4 px-4 py-3">
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#AB8744" className="w-6 h-6">
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#AB8744" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2.5 0 4.5-2 4.5-4.5S14.5 3 12 3 7.5 5 7.5 7.5 9.5 12 12 12zm0 0c-4 0-7 2-7 5v2h14v-2c0-3-3-5-7-5z" />
              </svg>
            </button>
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#AB8744" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.4 12.6a2 2 0 0 0 2 1.4h7.2a2 2 0 0 0 2-1.6L21 6H6" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="17" cy="20" r="1" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
