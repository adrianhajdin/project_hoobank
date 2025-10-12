import { useState } from "react";
import { close, logo, menu } from "../assets";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);

  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 bg-gradient-to-r from-gray-900 via-gray-800 to-black shadow-lg fixed top-0 left-0 z-50">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="logo" className="w-[140px] h-[40px] object-contain" />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden sm:flex items-center gap-8">
        {navLinks.map((nav) => (
          <li key={nav.id}>
            <a
              href={`#${nav.id}`}
              onClick={() => setActive(nav.title)}
              className={`text-base font-medium transition-all duration-300 ${
                active === nav.title
                  ? "text-white border-b-2 border-pink-500"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {nav.title}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Icon */}
      <div className="sm:hidden flex">
        <img
          src={toggle ? close : menu}
          alt="menu"
          className="w-7 h-7 cursor-pointer"
          onClick={() => setToggle(!toggle)}
        />
      </div>

      {/* Mobile Sidebar */}
      {toggle && (
        <div className="sm:hidden absolute top-16 right-4 w-56 bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col gap-4 transition-all duration-300">
          {navLinks.map((nav) => (
            <a
              key={nav.id}
              href={`#${nav.id}`}
              onClick={() => {
                setActive(nav.title);
                setToggle(false);
              }}
              className={`text-lg font-medium ${
                active === nav.title
                  ? "text-white border-l-4 border-pink-500 pl-2"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {nav.title}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
