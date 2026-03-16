import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
    { path: "/", label: "Home" },
    { path: "/events", label: "Events" },
    { path: "/results", label: "Results" },
    { path: "/ranking", label: "Ranking" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <footer className="bg-[#0A0A23] text-white mt-10 mb-20 md:mb-0 border-t border-gray-200 text-center">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {/* Logo & Description */}
        <div className="flex flex-col items-center gap-4">
          <img src="/runindia-logo.png" alt="Run India Logo" className="w-32 md:w-40" />
          <p className="text-xs md:text-sm max-w-xs">
            Run India is your ultimate marathon and race partner. Discover, participate, and conquer events across the nation.
          </p>
        </div>

        {/* Quick Links - Horizontal */}
        <div>
          <h2 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-[#E31E24]">Quick Links</h2>
          <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm">
            {quickLinks.map((link) => (
              <Link key={link.path} to={link.path} className="hover:text-[#E31E24]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-base md:text-lg font-semibold text-[#E31E24]">Connect With Us</h2>
          <div className="flex gap-4 text-xl justify-center">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#E31E24]">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#E31E24]">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#E31E24]">
              <FaTwitter />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#E31E24]">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#fff] border-t border-gray-200 text-xs md:text-sm text-black py-3 md:py-4">
        © {new Date().getFullYear()} Run India. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
