import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const AdminDash = () => {
  const searchData = useLoaderData();
  const [userOwnFlight, setUserOwnFlight] = useState([]);
  const [ticketInfo, setTicketInfo] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://airline-server-deployment.vercel.app/ticket")
      .then((response) => response.json())
      .then((data) => setTicketInfo(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (Array.isArray(searchData)) {
      const filteredFlights = searchData.filter(
        (flight) =>
          !ticketInfo.some((ticket) => ticket.flight_id === flight._id),
      );

      setUserOwnFlight(filteredFlights);
    }
  }, [ticketInfo, searchData]);

  const handleDeleteBtn = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this flight!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://airline-server-deployment.vercel.app/search/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              setUserOwnFlight((prev) =>
                prev.filter((flight) => flight._id !== id),
              );

              Swal.fire("Deleted!", "Your flight has been deleted.", "success");
            }
          })
          .catch(() => {
            Swal.fire("Error!", "Failed to delete flight.", "error");
          });
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Dashboard Header */}
      <div className="max-w-7xl mx-auto bg-gradient-to-r from-blue-50 via-white to-indigo-50 border border-blue-100 pb-20">
        {/* Dashboard Header */}

        <div className=" p-5 md:p-7 shadow-sm ">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-5">
            {/* Left Side */}
            <div className="text-center sm:text-left">
              <div className="flex justify-center sm:justify-start mb-2">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  ✈ Management System
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
                Admin Dashboard
              </h1>

              <p className="text-slate-500 mt-2 text-sm md:text-base">
                Manage your flights and bookings easily.
              </p>
            </div>

            {/* Right Side */}
            <div className="flex flex-col items-center gap-2 bg-white border border-blue-100 rounded-xl ">
              <Link
                to="/"
                className="flex-1 sm:flex-none text-center w-full bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm shadow-md shadow-blue-200 transition duration-300"
              >
                🏠 Back to Home
              </Link>

              <div className="flex-1 sm:flex-none text-center  px-4 sm:px-5 py-2 shadow-sm">
                <p className="text-xs text-slate-500 font-medium">
                  Available Flights
                </p>

                <h2 className="text-2xl font-extrabold text-blue-600 mt-1">
                  {userOwnFlight.length}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Navigation */}
        <div className="bg-gradient-to-r from-blue-50 via-white to-indigo-50 border-b-2 border-blue-200 shadow-sm mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            <Link
              to="/admin"
              className="bg-blue-600 text-white  py-3 px-2 text-center font-semibold text-sm hover:bg-blue-700 transition"
            >
              ✈ SHOW FLIGHT
            </Link>

            <Link
              to="/add"
              className="bg-blue-100 text-slate-700 py-3 px-2 text-center font-semibold text-sm hover:bg-blue-200 hover:text-blue-700 transition"
            >
              + ADD FLIGHT
            </Link>

            <Link
              to="/ticket"
              className="bg-blue-100 text-slate-700 py-3 px-2 text-center font-semibold text-sm hover:bg-blue-200 hover:text-blue-700 transition"
            >
              🎫 SHOW TICKET
            </Link>

            <Link
              to="/customer"
              className="bg-blue-100 text-slate-700 py-3 px-2 text-center font-semibold text-sm hover:bg-blue-200 hover:text-blue-700 transition"
            >
              👥 CUSTOMER
            </Link>
          </div>
        </div>

        {/* Flight Section */}
        <div className="mb-5 px-5 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Available Flights
            </h2>

            <p className="text-sm text-slate-500">
              View and manage all available flights.
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-blue-600"></span>
          </div>
        ) : userOwnFlight.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 text-center py-16 px-4">
            <div className="text-5xl mb-4">✈️</div>

            <h3 className="text-xl font-bold text-slate-700">
              No Flights Available
            </h3>

            <p className="text-slate-500 mt-2 mb-5">
              Add a new flight to get started.
            </p>

            <Link
              to="/add"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Add New Flight
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 px-5">
            {userOwnFlight.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition duration-300"
              >
                {/* Flight Card Header */}
                <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-4 text-white flex justify-between items-center">
                  <div>
                    <p className="text-xs text-slate-300 uppercase tracking-wider">
                      Flight Route
                    </p>

                    <h3 className="text-lg font-bold mt-1">
                      {item.from_location} → {item.to_location}
                    </h3>
                  </div>

                  <span className="bg-white/20 border border-orange-400/30 rounded-lg px-3 py-2 text-xs font-semibold">
                    {item.flight_class_type}
                  </span>
                </div>

                {/* Flight Details */}
                <div className="p-5">
                  <div className="flex justify-between items-center gap-2">
                    {/* Departure */}
                    <div className="flex-1">
                      <p className="text-2xl md:text-3xl font-bold text-slate-800">
                        {item.departure_time}
                      </p>

                      <p className="font-bold text-slate-800 mt-1">
                        {item.from_location}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {item.departure_date}
                      </p>

                      <p className="text-xs text-slate-500 mt-2">
                        Hazrat Shahjalal
                      </p>
                    </div>

                    {/* Journey */}
                    <div className="flex-1 text-center px-1">
                      <p className="text-xs text-slate-500 mb-2">One Stop</p>

                      <div className="flex items-center gap-1">
                        <div className="h-[2px] bg-slate-400 flex-1"></div>

                        <span className="text-orange-500 text-xl">✈</span>

                        <div className="h-[2px] bg-slate-400 flex-1"></div>
                      </div>

                      <p className="text-xs font-semibold text-slate-600 mt-2">
                        {item.total_journey_time}
                      </p>
                    </div>

                    {/* Arrival */}
                    <div className="flex-1 text-right">
                      <p className="text-2xl md:text-3xl font-bold text-slate-800">
                        {item.arrival_time}
                      </p>

                      <p className="font-bold text-slate-800 mt-1">
                        {item.to_location}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {item.arrival_date}
                      </p>

                      <p className="text-xs text-slate-500 mt-2">
                        {item.airport_name}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-dashed border-slate-300 my-5"></div>

                  {/* Price & Actions */}
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    {/* Ticket Price */}
                    <div className="text-center sm:text-left">
                      <p className="text-xs text-slate-500 uppercase">
                        Ticket Price
                      </p>

                      <h3 className="text-2xl font-bold text-orange-600">
                        ${item.ticket_price}
                      </h3>

                      <p className="text-xs text-slate-500">Per Adult</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 w-full sm:w-auto">
                      <Link
                        to={`/flight-update/${item._id}`}
                        className="flex-1 sm:flex-none text-center bg-green-600 hover:bg-green-800 text-white px-5 py-3 rounded-lg text-sm font-semibold transition"
                      >
                        Update Flight
                      </Link>

                      <button
                        onClick={() => handleDeleteBtn(item._id)}
                        className="flex-1 sm:flex-none bg-red-50 border border-red-200 hover:bg-red-600 hover:text-white text-red-600 px-5 py-3 rounded-lg text-sm font-semibold transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDash;
