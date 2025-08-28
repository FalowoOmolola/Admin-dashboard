import React from 'react';

const StatsCard = ({ title, total, icon }) => {
  return (
    <div className="flex items-center gap-3 px-2 py-4 rounded-lg shadow-sm bg-white w-full
                sm:pr-2 md:pr-3 lg:pr-5">
      <div className="bg-[#3255cf] text-white rounded-lg flex items-center justify-center 
                      w-8 h-8 sm:w-5 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12">
        {icon}
      </div>

      <div className="flex flex-col justify-center text-xs sm:text-sm md:text-base lg:text-lg">
        <p className="text-gray-500">{title}</p>
        <h3 className="font-semibold text-gray-800">{total}</h3>
      </div>
    </div>
  );
};

export default StatsCard;
