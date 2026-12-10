import React, { useEffect, useState } from "react";
import Card from "./Card";

const TendingSection = () => {
  const [tendingData, setTendingData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/flight")
      .then((response) => response.json())
      .then((data) => setTendingData(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="w-full  mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-36 py-14">
      <div className="pb-8">
        <h3 className="text-xl sm:text-2xl text-blue-950 font-semibold border-s-4 border-orange-400 px-3">
          Trending in Dhaka
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 items-stretch">
        {tendingData.map((item) => (
          <div key={item._id} className="w-full min-w-0 h-full">
            <Card item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TendingSection;
