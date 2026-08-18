import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="
        fixed top-0 z-\[9999\] mt-\[10px\]
        flex h-[10vh] w-full
        items-center justify-between
        px-[1vw]
      "
    >
      {/* Logo */}
      <div
        id="nav1"
        className="relative flex h-\[83px\] w-\[206px\] overflow-hidden"
      >
        <div id="mainsvg" className="flex items-center">
          <h1 className="text-[25px] font-black tracking-[-0.07em] text-black md:text-[32px]">
            RREAMSO
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <div id="nav2" className="flex gap-[3vw] text-white">

        {/* Desktop Links */}
        <div id="links" className="hidden gap-[3vw] md:flex">

          <Link to="/" className="no-underline text-black">
            Home
          </Link>

          <Link to="/event" className="no-underline text-black">
            Event
          </Link>

          <Link to="/gallery" className="no-underline text-black">
            Gallery
          </Link>

          <Link to="/booking" className="no-underline text-black">
            Booking
          </Link>

          <Link to="/about" className="no-underline text-black">
            About Us
          </Link>

        </div>

        {/* Menu Icon */}
        <div
          id="navicon"
          className="flex gap-[8vw] md:gap-[3vw]"
        >
          <i
            id="menubar"
            className="ri-menu-2-line cursor-pointer text-2xl"
          />
        </div>

      </div>
    </nav>
  );
}

export default Navbar;