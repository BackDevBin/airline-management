import React, { useState, useRef, useEffect } from "react";
import { CgAirplane } from "react-icons/cg";
import { FaChevronRight, FaExchangeAlt } from "react-icons/fa";
import FlightShedule from "../FlightShedule";

const FlyFrom = () => {
  const [activeTab, setActiveTab] = useState("BOOK TRIP");
  const [searchData, setSearchData] = useState([]);
  const [hideTitle, setHideTitle] = useState(false);

  const [selectedOption, setSelectedOption] = useState("economy");
  const [selectedPassenger, setSelectedPassenger] = useState("1 Adult");
  const [selectedDate, setSelectedDate] = useState("");

  const [flightType, setFlightType] = useState("Return");
  const [flightStatusType, setFlightStatusType] = useState("Depart");

  const [bookingType, setBookingType] = useState("reference");
  const [statusSearchType, setStatusSearchType] = useState("route");

  const [hasSearched, setHasSearched] = useState(false);

  const [arrival, setArrival] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef(null);

  const cities = [
    "London",
    "Switzerland",
    "Australia",
    "Paris",
    "Germany",
    "Bangkok",
    "USA",
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        suggestionRef.current &&
        !suggestionRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(arrival.toLowerCase()),
  );

  const tabName = [
    "BOOK TRIP",
    "MANAGE BOOKING",
    "CHECK IN",
    "FLIGHT STATUS",
    "FLIGHT SCHEDULE",
  ];

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  // Search Flights
  const SearchBtn = (event) => {
    setHasSearched(true);
    event.preventDefault();

    const form = event.target;
    const destination = form.des.value;

    fetch("https://airline-server-deployment.vercel.app/search")
      .then((response) => response.json())
      .then((data) => {
        const searchF = data.filter(
          (flight) =>
            flight?.to_location &&
            flight.to_location
              .toLowerCase()
              .includes(destination.toLowerCase()),
        );

        setHideTitle(true);
        setSearchData(searchF);
      })
      .catch((error) => console.log(error));
  };

  const inputStyle =
    "w-full min-w-0 border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition duration-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-200";

  const primaryButton =
    "bg-blue-950 text-white px-8 py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-blue-800 transition duration-300";

  const mobileTabs = tabName.filter((tab) => tab !== activeTab);

  return (
    <div className="relative z-20 -mt-20 md:-mt-28 pb-10 w-full max-w-7xl mx-auto px-4">
      {/* MAIN BOOKING CARD */}
      <div className="bg-white rounded-2xl shadow-lg  border border-slate-100">
        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center bg-black text-white rounded-t-2xl overflow-hidden">
          {tabName.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`flex-1 py-5 px-3 text-xs lg:text-sm font-bold tracking-wider transition-all duration-300 ${
                activeTab === tab
                  ? "bg-white text-blue-950"
                  : "hover:bg-blue-950"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* BOOK TRIP */}
          {activeTab === "BOOK TRIP" && (
            <div className="animate-fadeIn">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                <h3 className="text-blue-950 text-lg md:text-xl font-semibold">
                  Hi, where would you like to go?
                </h3>

                <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 accent-blue-700"
                  />
                  Express Booking - quicker, easier
                </label>
              </div>

              <div className="border-t border-slate-200 pt-6">
                {/* BOOKING OPTIONS */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-6">
                  <div className="inline-flex flex-wrap items-center gap-4 bg-slate-50 border border-slate-200 rounded-full p-1.5 w-fit">
                    <button className="bg-blue-600 text-white rounded-full px-5 py-2 text-xs font-bold tracking-wider">
                      BOOK FLIGHTS
                    </button>

                    <button className="text-slate-600 px-3 py-2 text-xs font-medium tracking-wider hover:text-blue-600 transition">
                      REDEEM FLIGHTS
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-700">
                    {["Return", "One-way"].map((type) => (
                      <label
                        key={type}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="flightType"
                          value={type}
                          checked={flightType === type}
                          onChange={(e) => setFlightType(e.target.value)}
                          className="w-5 h-5 accent-blue-600"
                        />
                        {type}
                      </label>
                    ))}

                    <button className="text-blue-600 hover:text-blue-800 transition">
                      Multi-city <span className="text-lg">›</span>
                    </button>
                  </div>
                </div>

                <form onSubmit={SearchBtn}>
                  {/* FLIGHT INPUTS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {/* LOCATION */}
                    <div className="relative flex items-center">
                      <div className="w-1/2 border border-slate-200 rounded-l-md p-3 min-h-[64px]">
                        <input
                          type="text"
                          name="loc"
                          placeholder="Departure city"
                          required
                          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500 text-slate-800"
                        />
                      </div>

                      <div className="absolute left-1/2 -translate-x-1/2 z-10 bg-slate-100 text-blue-950 rounded-full p-2 shadow-sm">
                        <FaExchangeAlt />
                      </div>

                      <div
                        ref={suggestionRef}
                        className="relative w-1/2 border border-slate-200 rounded-r-md p-3 min-h-[64px]"
                      >
                        <input
                          type="text"
                          name="des"
                          value={arrival}
                          onChange={(e) => setArrival(e.target.value)}
                          onFocus={() => setShowSuggestions(true)}
                          placeholder="Arrival city"
                          required
                          className="w-full bg-transparent text-sm outline-none pl-2 placeholder:text-slate-500 text-slate-800"
                        />

                        {showSuggestions && (
                          <div className="absolute top-full left-0 mt-2 w-full bg-white shadow-lg rounded-md border border-slate-200 z-50 max-h-52 overflow-y-auto">
                            <p className="text-xs text-slate-400 p-3">
                              Suggested Cities
                            </p>

                            {filteredCities.length > 0 ? (
                              filteredCities.map((city) => (
                                <button
                                  key={city}
                                  type="button"
                                  onClick={() => {
                                    setArrival(city);
                                    setShowSuggestions(false);
                                  }}
                                  className="block w-full text-left px-3 py-2 text-sm hover:bg-slate-100 text-slate-700"
                                >
                                  {city}
                                </button>
                              ))
                            ) : (
                              <p className="text-sm text-slate-400 px-3 py-2">
                                No city found
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* DEPARTURE AND RETURN DATE */}
                    <div className="grid grid-cols-2 border border-slate-200 rounded-md overflow-hidden">
                      <div className="p-3 border-r border-slate-200">
                        <label className="block text-xs text-slate-400 mb-1">
                          Departure date
                        </label>

                        <input
                          type="date"
                          className="w-full text-xs sm:text-sm outline-none bg-transparent text-slate-700"
                        />
                      </div>

                      <div className="p-3">
                        <label className="block text-xs text-slate-400 mb-1">
                          Return date
                        </label>

                        <input
                          type="date"
                          disabled={flightType === "One-way"}
                          className="w-full text-xs sm:text-sm outline-none bg-transparent text-slate-700 disabled:opacity-40"
                        />
                      </div>
                    </div>

                    {/* PASSENGERS AND CLASS */}
                    <div className="grid grid-cols-2 gap-2 border border-slate-200 rounded-md p-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Passengers
                        </label>

                        <select
                          value={selectedPassenger}
                          onChange={(e) => setSelectedPassenger(e.target.value)}
                          className="w-full text-sm outline-none bg-transparent text-slate-800"
                        >
                          <option>1 Adult</option>
                          <option>2 Adult</option>
                          <option>3 Adult</option>
                          <option>2 Adult and 2 child</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Class
                        </label>

                        <select
                          value={selectedOption}
                          onChange={(e) => setSelectedOption(e.target.value)}
                          className="w-full text-sm outline-none bg-transparent text-slate-800"
                        >
                          <option value="economy">Economy</option>
                          <option value="premium">Premium Economy</option>
                          <option value="business">Business</option>
                          <option value="first">First/Suites</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* SEARCH BUTTON */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-5 mt-8">
                    <div className="text-sm">
                      <p className="text-blue-600 font-medium cursor-pointer hover:text-orange-500 transition">
                        ✨ Get best flights quicker ›
                      </p>

                      <p className="text-slate-500 mt-1">
                        Search and compare fares easier
                      </p>
                    </div>

                    <button
                      type="submit"
                      className={`${primaryButton} w-full sm:w-auto sm:min-w-[180px] rounded-md hover:text-orange-500`}
                    >
                      SEARCH
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* MANAGE BOOKING */}
          {activeTab === "MANAGE BOOKING" && (
            <div className="animate-fadeIn">
              <h3 className="text-blue-950 text-lg md:text-xl font-semibold mb-5">
                Manage your booking
              </h3>

              <p className="text-sm text-slate-600 border-t border-slate-200 pt-5 mb-6">
                Enter your booking details to manage your itinerary
              </p>

              <div className="flex flex-wrap gap-5 mb-5 text-sm text-slate-700">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="bookingType"
                    checked={bookingType === "reference"}
                    onChange={() => setBookingType("reference")}
                    className="accent-blue-600 w-4 h-4"
                  />
                  Booking reference
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="bookingType"
                    checked={bookingType === "ticket"}
                    onChange={() => setBookingType("ticket")}
                    className="accent-blue-600 w-4 h-4"
                  />
                  E-ticket number
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder={
                    bookingType === "reference"
                      ? "Six character booking reference"
                      : "E-ticket number"
                  }
                  className={inputStyle}
                />

                <input
                  type="text"
                  placeholder="Last/Family name (As in Passport)"
                  className={inputStyle}
                />

                <button className={`${primaryButton} rounded-md`}>
                  MANAGE BOOKING
                </button>
              </div>
            </div>
          )}

          {/* CHECK IN */}
          {activeTab === "CHECK IN" && (
            <div className="animate-fadeIn">
              <h3 className="text-blue-950 text-lg md:text-xl font-semibold mb-5">
                Online Check In
              </h3>

              <div className="bg-rose-50 border border-rose-100 text-gray-700 p-4 md:p-5 rounded-lg text-sm leading-relaxed mb-6">
                Singapore Airlines customers flying to South East Asian
                destinations, Dhaka in Bangladesh, Male in Maldives, Kathmandu
                in Nepal, Colombo in Sri Lanka, Japan (except SQ12) and South
                Korea should check in at Terminal 2. For Singapore Airlines
                flights to other destinations, check-in will remain at Terminal
                3.
              </div>

              <div className="flex flex-wrap gap-5 mb-5 text-sm text-slate-700">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="checkBooking"
                    defaultChecked
                    className="accent-blue-600 w-4 h-4"
                  />
                  Booking reference
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="checkBooking"
                    className="accent-blue-600 w-4 h-4"
                  />
                  E-ticket number
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Six character booking reference"
                  className={inputStyle}
                />

                <input
                  type="text"
                  placeholder="Last/Family name (As in Passport)"
                  className={inputStyle}
                />

                <button className={`${primaryButton} rounded-md`}>
                  CHECK IN
                </button>
              </div>
            </div>
          )}

          {/* FLIGHT STATUS */}
          {activeTab === "FLIGHT STATUS" && (
            <div className="animate-fadeIn">
              <h3 className="text-blue-950 text-lg md:text-xl font-semibold mb-5">
                Get flight status updates
              </h3>

              <div className="border-t border-slate-200 pt-5">
                <div className="flex flex-col sm:flex-row justify-between gap-5 mb-6">
                  <div className="flex flex-wrap gap-5 text-sm text-slate-700">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="statusType"
                        checked={statusSearchType === "route"}
                        onChange={() => setStatusSearchType("route")}
                        className="accent-blue-600 w-4 h-4"
                      />
                      By route
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="statusType"
                        checked={statusSearchType === "number"}
                        onChange={() => setStatusSearchType("number")}
                        className="accent-blue-600 w-4 h-4"
                      />
                      By flight number
                    </label>
                  </div>

                  <div className="flex bg-slate-100 rounded-full p-1 w-fit">
                    {["Depart", "Arrive"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFlightStatusType(type)}
                        className={`px-5 py-2 text-sm rounded-full transition ${
                          flightStatusType === type
                            ? "bg-blue-950 text-white"
                            : "text-slate-700 hover:text-blue-600"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {statusSearchType === "route" ? (
                    <div className="flex items-center border border-slate-200 rounded-md bg-white">
                      <input
                        type="text"
                        placeholder="FROM"
                        className="w-1/2 min-w-0 p-3 text-sm outline-none bg-white text-black placeholder:text-gray-500"
                      />

                      <CgAirplane className="text-xl text-blue-950 shrink-0" />

                      <input
                        type="text"
                        placeholder="TO"
                        className="w-1/2 min-w-0 p-3 text-sm outline-none bg-white text-black placeholder:text-gray-500"
                      />
                    </div>
                  ) : (
                    <input
                      type="text"
                      placeholder="Flight number"
                      className={inputStyle}
                    />
                  )}

                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className={inputStyle}
                  />

                  <button className={`${primaryButton} rounded-md`}>
                    SEARCH
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* FLIGHT SCHEDULE */}
          {activeTab === "FLIGHT SCHEDULE" && (
            <div className="animate-fadeIn">
              <h3 className="text-blue-950 text-lg md:text-xl font-semibold mb-5">
                Flight Schedule
              </h3>

              <div className="border-t border-slate-200 pt-5">
                <p className="text-sm text-slate-600">
                  Check flight schedules and plan your journey.
                </p>

                <p className="text-blue-950 font-medium mt-5">
                  Tab FLIGHT SCHEDULE Content
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className="md:hidden flex flex-col gap-2 mt-3">
        {mobileTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-4 flex justify-between items-center text-blue-950 font-medium text-sm shadow-sm hover:border-blue-400 hover:bg-blue-50 transition duration-300"
          >
            <span>
              {tab === "BOOK TRIP"
                ? "Book trips"
                : tab === "MANAGE BOOKING"
                  ? "Manage booking"
                  : tab === "CHECK IN"
                    ? "Check in"
                    : tab === "FLIGHT STATUS"
                      ? "Flight status"
                      : "Flight schedule"}
            </span>

            <FaChevronRight className="text-slate-400" />
          </button>
        ))}
      </div>

      {/* SEARCH RESULTS */}

      <div className="w-full">
        {/* Search Result Header */}
        {hideTitle && hasSearched && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-6">
            <div>
              <h3 className="text-2xl text-blue-950 font-bold border-l-4 border-orange-400 px-3">
                Available Tickets
              </h3>

              <p className="text-sm text-slate-500 mt-2 px-3">
                Find your perfect flight and book your ticket.
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 w-fit">
              <p className="text-sm text-slate-500 font-medium">
                Total Available Tickets
              </p>

              <p className="text-2xl font-bold text-blue-700">
                {searchData.length}
              </p>
            </div>
          </div>
        )}

        {/* Available Tickets */}
        {searchData.length > 0 ? (
          <div className="space-y-4">
            {searchData.map((item) => (
              <FlightShedule key={item._id} item={item} />
            ))}
          </div>
        ) : hasSearched ? (
          /* Empty State */
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm py-12 px-5 text-center">
            <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5">
              <span className="text-4xl">✈️</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
              No Flights Available!
            </h3>

            <p className="text-slate-500 text-sm sm:text-base mt-3 max-w-md mx-auto">
              Sorry, we couldn't find any flights matching your search. Please
              try another destination or select a different date.
            </p>

            <div className="mt-6">
              <span className="inline-block bg-orange-50 text-orange-600 border border-orange-100 px-4 py-2 rounded-lg text-sm font-semibold">
                0 Tickets Found
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default FlyFrom;
