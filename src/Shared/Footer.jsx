import React from "react";
import fb from "../assets/fb.png";
import twitter from "../assets/tw.png";
import instagram from "../assets/insta.png";
import pin from "../assets/pinta.png";
import { Link } from "react-router-dom";
import { FaInbox, FaLocationArrow, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    // px-5 sm:px-8 md:px-36
    <div className="bg-blue-950  px-4">
      <footer className="footer flex flex-col md:flex-row justify-between gap-8 md:gap-0 py-10 text-base-content w-full max-w-7xl mx-auto ">
        {/* Logo */}
        <div className="w-full md:w-auto">
          <div className="font-bold text-lg w-full">
            <Link to="/">
              <img src="https://i.ibb.co/MnKKP92/bloh.png" alt="Logo" />
            </Link>
          </div>

          <p className="w-full md:w-96 mt-3">
            Book and manage flights on the go. Jet off on app-exclusive fares.
            Travel seamlessly with the SingaporeAir mobile app now.
          </p>
        </div>

        {/* Contact */}
        <div className="w-full md:w-auto">
          <span className="footer-title">Contact</span>

          <p className="flex gap-3 items-center">
            <FaLocationArrow className="shrink-0" />
            20 School Ln, Rose Valley, PA, 19063
          </p>

          <p className="flex gap-3 items-center">
            <FaPhone className="shrink-0" />
            +44 1223 200000
          </p>

          <p className="flex gap-3 items-center">
            <FaPhone className="shrink-0" />
            +44 0870 4500000 (fax)
          </p>

          <p className="flex gap-3 items-center">
            <FaInbox className="shrink-0" />
            info@example.com
          </p>
        </div>
      </footer>

      {/* Social & Newsletter */}
      <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-0 w-full max-w-7xl mx-auto">
        {/* Social */}
        <div className="w-full md:w-auto">
          <span className="footer-title">Connect with us</span>

          <div className="flex py-5 space-x-5">
            <Link to="https://twitter.com/">
              <img src={twitter} alt="Twitter" />
            </Link>

            <Link to="https://www.facebook.com/">
              <img src={fb} alt="Facebook" />
            </Link>

            <Link to="https://www.pinterest.com/">
              <img src={pin} alt="Pinterest" />
            </Link>

            <Link to="https://www.instagram.com/">
              <img src={instagram} alt="Instagram" />
            </Link>
          </div>
        </div>

        {/* Newsletter */}
        <div className="w-full md:w-auto">
          <span className="footer-title">Newsletter</span>

          <div className="form-control w-full md:w-80 py-5">
            <div className="relative">
              <input
                type="email"
                placeholder="Your Email Address"
                className="input input-bordered w-full pr-24"
              />

              <button className="btn btn-outline bg-blue-950 hover:bg-blue-800 hover:text-orange-500 absolute top-0 right-0 rounded-l-none">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center border-t border-white/10 p-5">
        <p className="text-xs sm:text-sm text-slate-400">
          ©2026 Tishan Sarker. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
