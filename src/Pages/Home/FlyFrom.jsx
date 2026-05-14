import React, { useContext, useEffect, useState } from "react";
import { CgAirplane } from "react-icons/cg";
import FlightShedule from "../FlightShedule";

const FlyFrom = () => {
  const [activeTab, setActiveTab] = useState("BOOK TRIP");
  const [searchData, setSearchData] = useState([]);
  const [hideTitle, setHideTitle] = useState(false);

  const handleTabClick = (tabNumber) => {
    setActiveTab(tabNumber);
  };

  const tabName = [
    "BOOK TRIP",
    "MANAGE BOOKING",
    "CHECK IN",
    "FLIGHT STATUS",
    "FLIGHT SCHEDULE",
  ];

  const [selectedOption, setSelectedOption] = useState("");

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const [selectedDate, setSelectedDate] = useState("");

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const SearchBtn = (event) => {
    event.preventDefault();
    const form = event.target;
    const location = form.loc.value;
    const destination = form.des.value;

    console.log(destination);

    fetch("http://localhost:5000/search")
      .then((response) => response.json())
      .then((data) => {
        const searchF = data.filter(
          (flight) =>
            flight?.to_location &&
            flight.to_location
              .toLowerCase()
              .includes(destination?.toLowerCase() || "")
        );

        setHideTitle(true);
        setSearchData(searchF);
        // console.log(searchF);
        console.log(destination);
      });
  };

  return (
    <div className="md:px-36">
      <div>
        <div className="text-white bg-white flex justify-between">
          {tabName.map((tabNumber) => (
            <button
              key={tabNumber}
              onClick={() => handleTabClick(tabNumber)}
              style={{
                backgroundColor:
                  tabNumber === activeTab ? "rgb(30 58 138)" : "black",
              }}
              className="w-full text-sm py-3"
            >
              {tabNumber}
            </button>
          ))}
        </div>
        <div className="bg-white pt-3 pb-12 shadow-xl">
          <form onSubmit={SearchBtn}>
            <div
              className="h-full px-5"
              key={tabName[0]}
              style={{ display: tabName[0] === activeTab ? "block" : "none" }}
            >
              <div className="flex justify-between items-center border-b-2">
                <h3 className="text-blue-900 py-4  text-lg font-semibold">
                  Hi, where would you like to go?
                </h3>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="myCheckbox"
                    className="w-3.5 h-3.5 bg-white"
                    checked
                  />
                  <p className="px-2">Express Booking - quicker, easier</p>
                </div>
              </div>

              <div className="flex justify-between pt-5 text-sm">
                <div>
                  <input type="radio" name="flights" id="flights" checked />
                  <p className="inline pl-1 pr-6">Book flights</p>

                  <input type="radio" name="flights" id="flights" />
                  <p className="inline px-1">Redeem flights</p>
                </div>

                <div className="flex text-blue-500 ">
                  <p className="hover:underline px-1 ">Apply promo code</p>
                  <p>|</p>
                  <p className="hover:underline px-1">Multi-city / Stopovers</p>
                </div>
              </div>

              <div className="flex items-center gap-4 pb-3 pt-3">
                <div className="w-1/2">
                  <input
                    className="bg-white w-1/2  rounded-none border p-2 border-slate-400 "
                    type="text"
                    name="loc"
                    placeholder="FROM"
                    required
                  />

                  <input
                    className="bg-white w-1/2 rounded-none border p-2 border-slate-400 focus:border-blue-500 focus:shadow-outline focus:rounded-none pl-10"
                    type="text"
                    name="des"
                    placeholder="TO"
                    required
                  />
                </div>

                <div className="w-1/2">
                  <input
                    className="bg-white w-1/2 rounded-none border p-2 border-slate-400 "
                    type="date"
                    placeholder="Depart Date"
                  />

                  <input
                    className="bg-white w-1/2 rounded-none border p-2 border-slate-400 focus:border-blue-500 focus:shadow-outline focus:rounded-none pl-10"
                    type="date"
                    placeholder="Return Date"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-4">
                  <select
                    id="selection"
                    name="selection"
                    className="mt-1 block w-full p-2 text-base border-slate-400 sm:text-sm bg-white border"
                    value={selectedOption}
                    onChange={handleOptionChange}
                  >
                    <option value="economy">Economy</option>
                    <option value="premium">Premium Economy</option>
                    <option value="business">Business</option>
                    <option value="first">First/Suites</option>
                  </select>

                  <select
                    id="selection"
                    name="selection"
                    className="mt-1 block w-full p-2 text-base border-slate-400 sm:text-sm bg-white border"
                    value={selectedOption}
                    onChange={handleOptionChange}
                  >
                    <option value="economy">1 Adult</option>
                    <option value="premium">2 Adult</option>
                    <option value="business">3 Adult</option>
                    <option value="first">2 Adult and 2 child</option>
                  </select>

                  <button
                    type="submit"
                    className="border py-2 px-14 uppercase text-sm bg-blue-900 text-white"
                  >
                    SEARCH
                  </button>
                </div>
              </div>
            </div>
          </form>

          <div
            className="h-56"
            key={tabName[0]}
            style={{ display: tabName[1] === activeTab ? "block" : "none" }}
          >
            <div className="flex justify-between border-b-2">
              <p>Enter your booking details to manage your itinerary</p>
            </div>

            <div>
              <label>
                <input type="radio" name="flights" id="flights" />
                Booking reference
              </label>

              <label>
                <input type="radio" name="flights" id="flights" />
                E-ticket number
              </label>
            </div>

            <div className="flex justify-between p-5">
              <input
                className="bg-white rounded-none border p-2 border-slate-400  pr-10 w-full"
                type="text"
                placeholder="Six character booking reference"
              />

              <input
                className="bg-white rounded-none border p-2 border-slate-400  pr-10 w-full"
                type="text"
                placeholder="Last/Family name(As in Passport)"
              />

              <button className="border py-1.5 w-1/2 uppercase text-sm bg-blue-900 text-white">
                Manage Booking
              </button>
            </div>
          </div>

          <div
            className="h-56"
            key={tabName[0]}
            style={{ display: tabName[2] === activeTab ? "block" : "none" }}
          >
            <div className="bg-rose-100 text-gray-700 p-5 rounded">
              <p>
                Singapore Airlines customers flying to South East Asian
                destinations, Dhaka in Bangladesh, Male in Maldives, Kathmandu
                in Nepal, Colombo in Sri Lanka, Japan (except SQ12) and South
                Korea should check in at Terminal 2.For Singapore Airlines
                flights to other destinations, check-in will remain at Terminal
                3.
              </p>
            </div>

            <div>
              <label>
                <input type="radio" name="flights" id="flights" />
                Booking reference
              </label>

              <label>
                <input type="radio" name="flights" id="flights" />
                E-ticket number
              </label>
            </div>

            <div className="flex justify-between p-5">
              <input
                className="bg-white rounded-none border p-2 border-slate-400 focus:border-slate-100 focus:rounded-lg pr-10 w-full"
                type="text"
                placeholder="Six character booking reference"
              />

              <input
                className="bg-white rounded-none border p-2 border-slate-400 focus:border-slate-100 focus:rounded-lg pr-10 w-full"
                type="text"
                placeholder="Last/Family name(As in Passport)"
              />

              <button className="border py-1.5 w-1/2 uppercase text-sm bg-blue-900 text-white">
                Check in
              </button>
            </div>
          </div>

          <div
            className="h-56"
            key={tabName[0]}
            style={{ display: tabName[3] === activeTab ? "block" : "none" }}
          >
            <div className=" border-b-2">
              <h3>Get flight status updates</h3>
            </div>

            <div className="flex justify-between">
              <div>
                <label>
                  <input type="radio" name="flights" id="flights" />
                  By route
                </label>

                <label>
                  <input type="radio" name="flights" id="flights" />
                  By flight numbe
                </label>
              </div>

              <div className="flex bg-blue-200 rounded-full p-2">
                <button className="bg-blue-900 rounded-full px-3">
                  Depart
                </button>
                <button className="rounded-full px-3">Arrive</button>
              </div>
            </div>

            <div className="flex p-5">
              <div className="w-fit border relative">
                <input
                  className="bg-white rounded-none border p-2 border-slate-400 focus:border-slate-100 focus:rounded-lg pr-10"
                  type="text"
                  placeholder="FROM"
                />
                <p className="absolute top-1/2 transform -translate-y-1/2 left-56 bg-white">
                  <CgAirplane className="text-slate-800" />
                </p>
                <input
                  className="bg-white rounded-none border p-2 border-slate-400 focus:border-blue-500 focus:shadow-outline focus:rounded-none pl-10"
                  type="text"
                  placeholder="TO"
                />
              </div>

              <div className="w-full max-w-xs mx-auto">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={handleDateChange}
                  className="block w-full px-4 py-2 mt-2 text-gray-700 placeholder-gray-400 border border-slate-400 bg-white"
                />
              </div>

              <button className="border py-1.5 px-12 uppercase text-sm bg-blue-900 text-white">
                Search
              </button>
            </div>
          </div>

          <div
            key={tabName[0]}
            style={{ display: tabName[4] === activeTab ? "block" : "none" }}
          >
            Tab {tabName[4]} Content
          </div>
        </div>
      </div>
      <div>
        <div className="py-14">
          {hideTitle ? (
            <h3 className="text-2xl text-blue-950 font-semibold border-s-4 border-orange-400 px-3">
              Searching Result
            </h3>
          ) : (
            <></>
          )}
        </div>

        <div>
          {searchData.map((item) => (
            <FlightShedule key={item._id} item={item}></FlightShedule>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlyFrom;
