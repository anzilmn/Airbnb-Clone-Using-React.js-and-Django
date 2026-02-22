import { useState } from "react";
import { Search, Globe, Menu, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim() !== "") {
      // Navigate to home page with the location query
      navigate(`/?location=${searchQuery}`);
    }
  };

  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <h1 className="text-[#FF5A5F] text-2xl font-bold hidden md:block">airbnb</h1>
          <img src="/logo-small.png" className="w-8 md:hidden" alt="logo" />
        </Link>

        {/* Search Bar */}
        <div className="flex items-center border rounded-full py-2 px-4 shadow-sm hover:shadow-md transition cursor-pointer gap-3">
          <input 
            type="text"
            placeholder="Search location..."
            className="outline-none text-sm font-medium w-24 md:w-64"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
          <div className="bg-[#FF5A5F] p-2 rounded-full text-white">
            <Search size={16} strokeWidth={3} />
          </div>
        </div>

        {/* User Menu */}
        <div className="flex items-center gap-4">
          <Link to="/upload" className="hidden md:block text-sm font-semibold hover:bg-gray-100 py-3 px-4 rounded-full transition">
            Airbnb your home
          </Link>
          <div className="flex items-center gap-3 border p-2 rounded-full hover:shadow-md transition cursor-pointer">
            <Menu size={18} />
            <div className="bg-gray-500 text-white rounded-full p-1">
              <User size={18} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;