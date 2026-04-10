import React from 'react';

const HeroSection = () => {
  const scrollToOrder = () => {
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full bg-green-50 mt-4 pb-8">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <img
          src="/images/hero-banner.jpg"
          alt="Hero Banner"
          className="w-full h-auto object-cover rounded-xl block mx-auto shadow-xl"
        />
        
        <div className="mt-10 mb-8 mx-auto w-fit max-w-[95%] relative overflow-hidden rounded-2xl md:rounded-full p-[3px] shadow-lg group">
          {/* Animated Rotating Gradient Border */}
          <div className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#bbf7d0_0%,#15803d_50%,#bbf7d0_100%)]" />
          
          {/* Inner Content Component */}
          <div className="relative bg-[#FAF9F6] w-full h-full rounded-xl md:rounded-full px-4 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-3 flex flex-col md:flex-row items-center justify-center text-center">
            <h2 className="text-[13px] min-[375px]:text-[15px] sm:text-base md:text-lg lg:text-xl font-bold text-gray-800 md:whitespace-nowrap leading-snug md:leading-normal">
              <span className="text-green-700 tracking-wide font-semibold block md:inline md:mr-1.5">৬ মাস থেকে ১০ বছরের বাচ্চাদের জন্য</span>
              <span className="text-gray-900 font-extrabold drop-shadow-sm block md:inline mt-0.5 md:mt-0">পুষ্টিকর সেরা খাবার</span>
            </h2>
          </div>
        </div>
        
        <button
          onClick={scrollToOrder}
          className="relative group w-[90%] sm:w-full max-w-sm sm:max-w-md mx-auto block text-center mt-8 sm:mt-12 mb-4 rounded-xl transition-transform duration-300 hover:-translate-y-1"
        >
          {/* Base metallic gradient & shadow layer */}
          <div className="absolute inset-0 bg-gradient-to-b from-green-500 via-green-600 to-green-700 rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.5)] sm:shadow-[0_10px_30px_rgba(22,163,74,0.6)] group-hover:shadow-[0_12px_25px_rgba(22,163,74,0.7)] sm:group-hover:shadow-[0_15px_40px_rgba(22,163,74,0.8)] transition-shadow duration-300"></div>
          
          {/* Metallic Top Glare */}
          <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-xl pointer-events-none"></div>
          
          {/* Bottom Reflection */}
          <div className="absolute bottom-0 inset-x-0 h-1/4 bg-gradient-to-t from-black/20 to-transparent rounded-b-xl pointer-events-none"></div>

          {/* Animated Shine Effect */}
          <div className="absolute inset-0 overflow-hidden rounded-xl">
             <div className="absolute inset-0 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/50 to-transparent w-full skew-x-[-20deg]"></div>
          </div>

          {/* Button Content */}
          <div className="relative flex items-center justify-center gap-2 sm:gap-3 py-2.5 sm:py-4 px-3 sm:px-6 border border-white/40 rounded-xl">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 sm:w-8 sm:h-8 text-white drop-shadow-md">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59" />
            </svg>
            <span className="text-white font-black text-[16px] min-[375px]:text-[17px] sm:text-2xl tracking-wide drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]">
              অর্ডার করতে এখানে ক্লিক করুন
            </span>
          </div>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
