'use client';

import React from 'react';

const ScrollingTextTailwind = () => {
  const achievements = [
    "6 Million Customers",
    "2,50,000+ 4.9 Star Ratings", 
    "Oprah's Favorite Things 2018 & 2019",
    "Featured on the Ellen's Show"
  ];

  return (
    <section className="bg-[#004a2b] text-white py-4 overflow-hidden">
      <div className="w-full overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap hover:animate-pause">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="flex items-center flex-shrink-0">
              {achievements.map((achievement, achievementIndex) => (
                <React.Fragment key={achievementIndex}>
                  <span className="text-lg md:text-xl font-semibold mx-2">
                    {achievement}
                  </span>
                  {achievementIndex < achievements.length - 1 && (
                    <span className="text-xl mx-3">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .hover\:animate-pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default ScrollingTextTailwind;