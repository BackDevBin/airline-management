import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { logOut, user } = useContext(AuthContext);

  let links = [
    { name: "PLAN TRAVEL", link: "/" },
    { name: "FLYING WITH US", link: "/" },
    { name: "TRAVEL INFO", link: "/" },
    { name: "WORLD CLASS", link: "/" },
  ];

  const handleLogOut = () => {
    logOut()
      .then(() => {
        console.log("out");
      })
      .catch((error) => console.log(error));
  };

  return (
    <nav className="bg-blue-950 shadow-md w-full fixed md:static top-0 left-0 md:px-36">
      <div className="md:flex justify-between items-center text-sm py-4 ">
        <div className="font-bold text-lg">
          <Link to="/">
            <img src="https://i.ibb.co/MnKKP92/bloh.png" alt="" />
          </Link>
        </div>

        <div
          onClick={() => setIsOpen(!isOpen)}
          className="text-black text-3xl absolute right-8 top-6 cursor-pointer md:hidden"
        >
          {isOpen ? <FaTimes></FaTimes> : <FaBars />}
        </div>

        <ul
          className={`md:flex md:items-center md:pb-0 pb-12 absolute md:static  md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in ${
            isOpen ? "top-18" : "top-[-490px]"
          }`}
        >
          {links.map((link) => (
            <li className="md:ml-8  md:my-0 my-7">
              <Link
                key={link.name}
                to={link.link}
                className="text-slate-50 hover:text-orange-500 duration-500"
              >
                {link.name}
              </Link>
            </li>
          ))}

          {user ? (
            <>
              {user?.email == "admin@gmail.com" ? (
                <>
                  <li className="md:ml-8  md:my-0 my-7">
                    <Link
                      to="/admin"
                      className="text-slate-50 hover:text-orange-500 duration-500 uppercase"
                    >
                      Dashboard
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li className="md:ml-8  md:my-0 my-7">
                    <Link
                      to="/dash"
                      className="text-slate-50 hover:text-orange-500 duration-500 uppercase"
                    >
                      Dashboard
                    </Link>
                  </li>
                </>
              )}
            </>
          ) : (
            <>
              <li className="md:ml-8  md:my-0 my-7">
                <Link
                  to="/"
                  className="text-slate-50 hover:text-orange-500 duration-500 uppercase"
                >
                  Contact
                </Link>
              </li>
            </>
          )}
        </ul>

        <div className="md:flex md:items-center hidden text-slate-50 ">
          {user ? (
            <>
              <div
                className="tooltip tooltip-bottom tooltip-info"
                data-tip={user?.displayName}
              >
                <Link to="/dash">
                  <img
                    src={user?.photoURL}
                    className="rounded-full w-7"
                    alt="Photo"
                  />
                </Link>
              </div>
              <p className="px-2">|</p>
              <button onClick={handleLogOut} className=" md:me-5">
                LOG-OUT
              </button>
            </>
          ) : (
            <>
              <button>
                <FaSearch />
              </button>
              <Link to={`/login`} className="hover:text-gray-300 px-4">
                LOG-IN
              </Link>

              <Link to={`/register`} className="hover:text-gray-300 px-4">
                SIGN UP
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
