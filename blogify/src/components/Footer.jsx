import React from "react";

const Footer = () => {
  return (
    <footer className="fixed bottom-0 w-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 text-gray-300 px-6 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-1 py-2">
        {/* Tagline */}
        <p className="text-sm text-center md:text-left font-poppins">
          Built with <span className="text-red-500">❤️</span> by Nidhi · Open to SDE Internships | 2026
        </p>

        {/* Links */}
        <div className="flex gap-6 text-sm font-poppins">
          <a
            href="https://github.com/nidhi22-11/CompareKart"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 hover:scale-105 transition-transform duration-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/nidhi-mailbox"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 hover:scale-105 transition-transform duration-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:nidhi.7mailbox@gmail.com"
            className="hover:text-pink-400 hover:scale-105 transition-transform duration-200"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto text-center text-sm font-poppins text-gray-300 py-1">
        © 2025 Blogify. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
