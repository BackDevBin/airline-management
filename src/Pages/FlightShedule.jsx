import React, { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const FlightShedule = ({ item }) => {
  const { user } = useContext(AuthContext);

  const bookBtn = () => {
    if (user == null) {
      Swal.fire({
        title: "You must be login first !!!",
        text: "Do you want to continue",
        icon: "warning",
        confirmButtonText: "Continue",
      });
    }
  };

  return (
    <div className="border border-slate-300 w-full flex justify-between mb-4 bg-slate-50">
      <div className="py-3 ps-4">
        <p className="inline pe-2 text-xl text-blue-800 font-bold">
          {item.from_location}
        </p>
        <span className="text-xl text-blue-800 font-bold">
          {item.departure_time}
        </span>
        <p className="text-black font-semibold">Hazrat Shahjalal</p>
        <p className="text-sm font-semibold">{item.departure_date}</p>
      </div>

      <div className="grid place-content-center text-center">
        <p className="text-sm font-semibold text-black">One-stops</p>
        <p className="border-t-2 border-orange-500 min-w-52"></p>
        <p className="text-sm font-semibold text-black">
          {item.total_journey_time}
        </p>
      </div>

      <div className=" min-w-40 py-3">
        <p className="inline pe-2 text-xl text-blue-800 font-bold">
          {item.to_location}
        </p>
        <span className="text-xl text-blue-800 font-bold">
          {item.arrival_time}
        </span>
        <p className="text-black font-semibold">{item.airport_name}</p>
        <p className="text-sm font-semibold">{item.arrival_date}</p>
      </div>
      <div className="border">
        <Link to={`/user/${item._id}`}>
          <button onClick={bookBtn} className="">
            <p className="bg-stone-700 text-white w-48 py-2 uppercase font-semibold">
              {item.flight_class_type}
            </p>
            <div className=" hover:bg-stone-500 ">
              <p className="uppercase hover:text-white text-black text-xl font-semibold pt-2">
                {item.ticket_price}
              </p>
              <p className="uppercase  text-black font-semibold pb-2 text-sm">
                per adult
              </p>
            </div>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default FlightShedule;
