import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white py-8 px-10 flex justify-between items-center gap-10">
      
      <nav>
        <ul className="flex gap-8 text-[#4a5d45] font-normal text-[18px]">
          <li>
            <Link to="/" className="hover:opacity-60 transition">Home</Link>
          </li>
          <li>
            <Link to="/about" className="hover:opacity-60 transition">About</Link>
          </li>
          <li>
            <Link to="/services" className="hover:opacity-60 transition">Services</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:opacity-60 transition">Contact</Link>
          </li>
        </ul>
      </nav>

      <div className="flex items-center justify-center">

        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="text-[#4a5d45] text-4xl font-serif border-[#4a5d45] flex items-center justify-center">
            <img src="/src/assets/Image/logo-green.svg" className="w-16 h-16 text-[#4a5d45]" />
          </div>
        </div>
      </div>

      <div className="text-[#4a5d45] text-[16px] font-normal">
        Love Nature by Tyler Moore
      </div>

    </footer>
  );
};

export default Footer;