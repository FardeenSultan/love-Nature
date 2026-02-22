import { Link } from "react-router-dom";
import logo from "../assets/Image/logo-white.svg";

function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-6 bg-transparent text-white">


      <div className="w-16 h-16">
        <img
          src={logo}
          alt="Logo"
          className="w-full h-full"
        />
      </div>


      <nav className="flex items-center gap-10">
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li><Link to="/" className="hover:opacity-70 transition">Home</Link></li>
          <li><Link to="/about" className="hover:opacity-70 transition">About</Link></li>
          <li><Link to="/services" className="hover:opacity-70 transition">Services</Link></li>
          <li><Link to="/contact" className="hover:opacity-70 transition">Contact</Link></li>
        </ul>

        <a href="" className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-black transition duration-300 font-semibold">
          202-555-0188
        </a>
      </nav>
    </header>
  );
}

export default Header;