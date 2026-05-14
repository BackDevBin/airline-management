import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const UserInterface = () => {
  const { user } = useContext(AuthContext);
  const ticket = useLoaderData();
  const {
    from_location,
    to_location,
    departure_date,
    arrival_date,
    departure_time,
    arrival_time,
    airport_name,
    total_journey_time,
    flight_class_type,
    ticket_price,
    _id,
  } = ticket;
  const flight_id = _id;

  const HandleBooked = (event) => {
    event.preventDefault();
    const form = event.target;
    const phn = form.phone.value;
    const passPort = form.passport.value;
    const name = user.displayName;
    const email = user.email;
    const ticketDetails = {
      flight_id,
      name,
      email,
      passPort,
      phn,
      from_location,
      to_location,
      departure_date,
      arrival_date,
      departure_time,
      arrival_time,
      airport_name,
      total_journey_time,
      flight_class_type,
      ticket_price,
    };

    fetch(`http://localhost:5000/ticket`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(ticketDetails),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          Swal.fire({
            title: "Ticket Confirmed !!!",
            text: "Do you want to continue",
            icon: "success",
            confirmButtonText: "Continue",
          });
        }
      });

    form.reset();
  };

  return (
    <div className="md:px-28 py-14 border-4 m-8">
      <form onSubmit={HandleBooked} className="flex gap-32">
        <div>
          <p className="text-slate-500  font-semibold text-lg py-4 uppercase">
            Personal Information
          </p>
          <div className="flex gap-5 place-items-center mb-4">
            <p className="text-slate-600  font-semibold min-w-20 text-lg">
              Name
            </p>
            <input
              type="text"
              value={user?.displayName}
              name="name"
              className="input input-bordered bg-slate-100 text-black block w-60"
              required
            />
          </div>
          <div className="flex gap-5 place-items-center mb-4">
            <p className="text-slate-600  font-semibold min-w-20 text-lg">
              Email
            </p>
            <input
              type="text"
              value={user?.email}
              name="email"
              className="input input-bordered bg-slate-100 text-black block w-60  "
              required
            />
          </div>
          <div className="flex gap-5 place-items-center mb-4">
            <p className="text-slate-600  font-semibold min-w-20 text-lg">
              Passport
            </p>
            <input
              type="text"
              placeholder="Passport Number"
              name="passport"
              className="input input-bordered bg-slate-100 text-black block w-60  "
              required
            />
          </div>
          <div className="flex gap-5 place-items-center mb-4">
            <p className="text-slate-600  font-semibold min-w-20 text-lg">
              Phone
            </p>
            <input
              type="text"
              placeholder="Phone Number"
              name="phone"
              className="input input-bordered bg-slate-100 text-black block w-60  "
              required
            />
          </div>
        </div>

        <div className="w-1/2">
          <p className="text-slate-500  font-semibold text-lg py-4 uppercase">
            Flight Information
          </p>
          <div className="bg-slate-200 w-max p-2">
            <div className="flex gap-5">
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold  min-w-28 text-center">
                  Destination :
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center  min-w-40">
                  {to_location}
                </p>
              </div>
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold text-center min-w-28 ">
                  Airport :
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center min-w-40">
                  {airport_name}
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold  min-w-28 text-center">
                  Depart. Date:
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center  min-w-40">
                  {departure_date}
                </p>
              </div>
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold text-center min-w-28 ">
                  Time :
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center min-w-40">
                  {departure_time}
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold  min-w-28 text-center">
                  Arrival Date :
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center  min-w-40">
                  {arrival_date}
                </p>
              </div>
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold text-center min-w-28 ">
                  Time :
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center min-w-40">
                  {arrival_time}
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold  min-w-28 text-center">
                  Flight Class :
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center  min-w-40">
                  {flight_class_type}
                </p>
              </div>
              <div className="flex gap-2 place-items-center pb-2">
                <p className="text-slate-700 font-semibold text-center min-w-28 ">
                  Price :
                </p>
                <p className="text-slate-500 font-semibold bg-slate-100 py-1 px-2 text-center min-w-40">
                  {ticket_price}
                </p>
              </div>
            </div>

            <div></div>

            <div className="text-end pt-2">
              <input
                className="btn btn-outline btn-primary normal-case"
                type="submit"
                value="Conform Ticket"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default UserInterface;
