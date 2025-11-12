"use client";

import Image from "next/image";

export default function HerbalTeasBanner() {
  return (
    <section className="w-full">
      {/* ===== Banner Image Section ===== */}
      <div className="relative w-full h-[200px] md:h-[200px] overflow-hidden">
        <Image
          src="/banner.png"
          alt="Herbal Teas Banner"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* /* ===== Text Section ===== */ }
        <div className="max-w-[650px] mx-auto px-4 py-12 text-center">
        <h2 className="text-[#AB8744] text-3xl md:text-4xl  font-Lao MN mb-4">
        Herbal Teas
           </h2>
        
        <div className="flex flex-col items-center">
          <p className="text-gray-700 text-base md:text-lg whitespace-nowrap">
            Explore a delightful range of herbal teas with natural flavors,
            perfect for relaxation and a refreshing experience in every
          </p>
          <p className="text-gray-700 text-base md:text-lg font-semibold mt-1">
            sip!
          </p>
        </div>

</div> 

</section>
  );
}
