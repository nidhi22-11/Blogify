import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-30 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 text-indigo-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-4xl font-bold font-poppins bg-clip-text text-transparent 
               bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 
               leading-tight transition-transform duration-300 hover:scale-105"
        >
          Blogify
        </Link>

        {/* Links */}
        <div className="flex gap-6">
    <a 
      href="/" 
      className="text-2xl text-gray-300 font-medium hover:text-pink-400 hover:underline underline-offset-4 transition duration-200"
    >
      Home
    </a>
    <a 
      href="/create" 
      className="text-2xl text-gray-300 font-medium hover:text-pink-400 hover:underline underline-offset-4 transition duration-200"
    >
      Create Post
    </a>
  </div>
      </div>

      <div className="h-2 w-full" style={{ backgroundColor: "#a53860" }}></div>
    </nav>
  );
}
