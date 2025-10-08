import { MdOutlineHome  } from "react-icons/md";
import { FaAppStore } from "react-icons/fa6";
import { FaGithub, FaDownload } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { Link } from "react-router";

const Navbar = () => {

  const links = (
    <>
      <Link to="/" className="ml-3 flex items-center gap-1 underline">
        <MdOutlineHome className="text-lg" />
        Home
      </Link>

      <Link to="/allApps" className="ml-3 flex items-center gap-1">
        <FaAppStore />
        Apps
      </Link>

      <Link to="/installation" className="ml-3 flex items-center gap-1">
        <FaDownload className="" />
        Installation
      </Link>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-md px-4 md:px-8 sticky top-0 z-50">
      {/* Left Section */}
      <div className="navbar-start flex items-center gap-2">
        <img src={logo} alt="logo" className="w-10 h-10" />
        <Link to="/" className="btn btn-ghost text-xl font-bold normal-case text-primary">
          HERO.IO
        </Link>
      </div>

      {/* Center Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold">
          {links}
        </ul>
      </div>

      {/* Right Section */}
      <div className="navbar-end">
        <a
          href="https://github.com/rimiruma"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary flex items-center gap-2"
        >
          <FaGithub /> Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
