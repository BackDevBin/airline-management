import React from "react";

const Card = ({ item }) => {
  return (
    <div className="w-full h-full min-w-0">
      {item && (
        <div className="relative w-full h-72 overflow-hidden rounded-md shadow-xl">
          <img
            src={item.url}
            className="w-full h-full object-cover"
            alt={item.name}
          />

          {/* Gradient */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-b from-transparent to-black h-28"></div>

          {/* Content */}
          <div className="absolute bottom-4 left-4 right-4 text-gray-50 border-b pb-3">
            <h3 className="text-xl sm:text-2xl font-semibold truncate">
              {item.name}
            </h3>

            <p>{item.class}</p>

            <div className="flex items-center">
              <p className="text-yellow-500 font-bold">|</p>

              <p className="px-1">
                from
                <span className="font-semibold px-1">BDT {item.amount}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Card;
