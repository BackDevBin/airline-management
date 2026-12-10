import React, { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const FlightShedule = ({ item }) => {
  const { user } = useContext(AuthContext);

  const bookBtn = (e) => {
    if (user == null) {
      e.preventDefault();

      Swal.fire({
        title: "You must be login first !!!",
        text: "Do you want to continue",
        icon: "warning",
        confirmButtonText: "Continue",
      });
    }
  };

  return (
    <div className="border border-slate-300 w-full mb-4 bg-slate-50 rounded-lg p-3 sm:p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        {/* Departure */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-lg sm:text-xl text-blue-800 font-bold">
              {item.from_location}
            </p>
            <span className="text-lg sm:text-xl text-blue-800 font-bold">
              {item.departure_time}
            </span>
          </div>

          <p className="text-black font-semibold text-sm sm:text-base">
            Hazrat Shahjalal
          </p>

          <p className="text-sm font-semibold text-gray-600">
            {item.departure_date}
          </p>
        </div>

        {/* Journey Info */}
        <div className="flex-1 grid place-content-center text-center min-w-0">
          <p className="text-sm font-semibold text-black">One-stops</p>

          <p className="border-t-2 border-orange-500 w-full min-w-24 sm:min-w-40 my-2"></p>

          <p className="text-sm font-semibold text-black">
            {item.total_journey_time}
          </p>
        </div>

        {/* Arrival */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-lg sm:text-xl text-blue-800 font-bold">
              {item.to_location}
            </p>
            <span className="text-lg sm:text-xl text-blue-800 font-bold">
              {item.arrival_time}
            </span>
          </div>

          <p className="text-black font-semibold text-sm sm:text-base">
            {item.airport_name}
          </p>

          <p className="text-sm font-semibold text-gray-600">
            {item.arrival_date}
          </p>
        </div>

        {/* Booking Button */}
        <div className="w-full md:w-40 lg:w-48 shrink-0">
          <Link
            to={`/user/${item._id}`}
            onClick={bookBtn}
            className="block w-full text-center"
          >
            <p className="bg-stone-700 text-white w-full py-2 uppercase font-semibold rounded-t-md">
              {item.flight_class_type}
            </p>

            <div className="hover:bg-stone-200 transition rounded-b-md border border-slate-200">
              <p className="uppercase text-black text-xl font-semibold pt-2">
                {item.ticket_price}
              </p>

              <p className="uppercase text-black font-semibold pb-2 text-sm">
                per adult
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FlightShedule;
