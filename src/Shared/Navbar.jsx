import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaSearch } from "react-icons/fa";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { logOut, user } = useContext(AuthContext);

  const links = [
    { name: "PLAN TRAVEL", link: "/" },
    { name: "FLYING WITH US", link: "/" },
    { name: "TRAVEL INFO", link: "/" },
    { name: "WORLD CLASS", link: "/" },
  ];

  const handleLogOut = () => {
    logOut()
      .then(() => {
        console.log("out");
        setIsOpen(false);
      })
      .catch((error) => console.log(error));
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-blue-950 shadow-md w-full fixed top-0 left-0 z-50 md:static">
      <div className="md:flex justify-between items-center text-sm py-4 px-6 md:px-36">
        {/* Logo */}
        <div className="font-bold text-lg relative z-50">
          <Link to="/" onClick={closeMenu}>
            <img src="https://i.ibb.co/MnKKP92/bloh.png" alt="Logo" />
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white text-2xl absolute right-6 top-6 z-50 md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Navigation Links */}
        <ul
          className={`
            fixed md:static top-0 left-0
            w-full h-screen md:h-auto
            bg-blue-950 md:bg-transparent
            flex flex-col md:flex-row
            items-center justify-center md:justify-end
            gap-7 md:gap-0
            transition-all duration-500 ease-in-out
            ${
              isOpen
                ? "translate-x-0 opacity-100 visible"
                : "-translate-x-full opacity-0 invisible md:translate-x-0 md:opacity-100 md:visible"
            }
            md:flex md:items-center md:w-auto md:z-auto
          `}
        >
          {links.map((link) => (
            <li key={link.name} className="md:ml-8">
              <Link
                to={link.link}
                onClick={closeMenu}
                className="text-slate-50 hover:text-orange-500
                duration-300 transition-all hover:tracking-wider
                font-medium"
              >
                {link.name}
              </Link>
            </li>
          ))}

          {/* Dashboard / Contact */}
          {user ? (
            <li className="md:ml-8">
              <Link
                to={user?.email === "admin@gmail.com" ? "/admin" : "/dash"}
                onClick={closeMenu}
                className="text-slate-50 hover:text-orange-500
                duration-300 transition-all hover:tracking-wider uppercase"
              >
                Dashboard
              </Link>
            </li>
          ) : (
            <li className="md:ml-8">
              <Link
                to="/"
                onClick={closeMenu}
                className="text-slate-50 hover:text-orange-500
                duration-300 transition-all hover:tracking-wider uppercase"
              >
                Contact
              </Link>
            </li>
          )}

          {/* Mobile Authentication */}
          <li className="flex md:hidden items-center gap-6 text-white mt-4">
            {user ? (
              <>
                <Link to="/dash" onClick={closeMenu}>
                  <img
                    src={user?.photoURL}
                    className="rounded-full w-9 h-9 object-cover"
                    alt="Profile"
                  />
                </Link>

                <button
                  onClick={handleLogOut}
                  className="hover:text-orange-500 transition duration-300"
                >
                  LOG-OUT
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="hover:text-orange-500 transition duration-300"
                >
                  LOG-IN
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="hover:text-orange-500 transition duration-300"
                >
                  SIGN UP
                </Link>
              </>
            )}
          </li>
        </ul>

        {/* Desktop Authentication */}
        <div className="hidden md:flex md:items-center text-slate-50">
          {user ? (
            <>
              <div
                className="tooltip tooltip-bottom tooltip-info"
                data-tip={user?.displayName}
              >
                <Link to="/dash">
                  <img
                    src={user?.photoURL}
                    className="rounded-full w-7 h-7 object-cover"
                    alt="Photo"
                  />
                </Link>
              </div>

              <p className="px-2">|</p>

              <button
                onClick={handleLogOut}
                className="md:me-5 hover:text-orange-500 transition duration-300"
              >
                LOG-OUT
              </button>
            </>
          ) : (
            <>
              <button>
                <FaSearch />
              </button>

              <Link
                to="/login"
                className="hover:text-orange-500 transition duration-300 px-4"
              >
                LOG-IN
              </Link>

              <Link
                to="/register"
                className="hover:text-orange-500 transition duration-300 px-4"
              >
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
