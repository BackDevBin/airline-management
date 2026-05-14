import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import FlightShedule from "./FlightShedule";
import Swal from "sweetalert2";

const AdminDash = () => {
  const searchData = useLoaderData();
  const [userOwnFlight, setUserOwnFlight] = useState([searchData]);
  const [ticketInfo, setTicketInfo] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/ticket")
      .then((response) => response.json())
      .then((data) => setTicketInfo(data));
  }, []);

  useEffect(() => {
    // Filter the userOwnFlight based on the ticketInfo.flight_id
    if (ticketInfo.length > 0) {
      const filteredFlights = searchData.filter(
        (flight) =>
          !ticketInfo.some((ticket) => ticket.flight_id === flight._id)
      );
      setUserOwnFlight(filteredFlights);
    } else {
      setUserOwnFlight(searchData);
    }
  }, [ticketInfo, searchData]);

  const handleDeleteBtn = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this Flight!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/search/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount > 0) {
              let remain = userOwnFlight.filter((ownToy) => ownToy._id !== id);
              setUserOwnFlight(remain);
            }
          });

        Swal.fire("Deleted!", "Your Flight has been deleted.", "success");
      }
    });
  };

  return (
    <div className="mx-14 my-10">
      <div className="w-full my-10">
        <div className="w-50 text-center">
          <h3 className="text-slate-700 text-xl font-semibold">Admin Panel</h3>
        </div>

        <div className="w-full my-10">
          <div className="w-50 text-center">
            <h3 className="btn btn-outline btn-primary normal-case  me-1">
              SHOW FLIGHT
            </h3>
            <Link to="/add">
              <button className="btn btn-primary normal-case  me-1">
                ADD FLIGHT
              </button>
            </Link>

            <Link to="/ticket">
              <button className="btn btn-primary normal-case  me-1">
                SHOW TICKET
              </button>
            </Link>
            <button className="btn btn-primary normal-case me-1">
              CUSTOMER
            </button>
          </div>
        </div>

        <div>
          {userOwnFlight.map((item) => (
            <div key={item._id}>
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
                  <p className="text-black font-semibold">
                    {item.airport_name}
                  </p>
                  <p className="text-sm font-semibold">{item.arrival_date}</p>
                </div>
                <div className="border">
                  <Link to={`/user/${item._id}`}>
                    <button className="">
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

                  <div
                    onClick={() => handleDeleteBtn(item._id)}
                    className="border flex justify-center items-center bg-transparent hover:bg-red-500 text-white p-2"
                  >
                    <button className="items-center">REMOVE</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDash;
