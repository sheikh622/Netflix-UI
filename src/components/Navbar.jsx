import { useState, useEffect } from 'react';
import { Search, Bell, User } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        <div className="flex items-center space-x-8">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix Logo"
            className="w-24 md:w-28 cursor-pointer"
          />
          <ul className="hidden md:flex space-x-6 text-sm">
            <li className="cursor-pointer hover:text-gray-300 font-semibold">Home</li>
            <li className="cursor-pointer hover:text-gray-300 transition">TV Shows</li>
            <li className="cursor-pointer hover:text-gray-300 transition">Movies</li>
            <li className="cursor-pointer hover:text-gray-300 transition">New & Popular</li>
            <li className="cursor-pointer hover:text-gray-300 transition">My List</li>
          </ul>
        </div>
        <div className="flex items-center space-x-6">
          <Search className="w-5 h-5 cursor-pointer hover:text-gray-300" />
          <span className="hidden md:block text-sm cursor-pointer hover:text-gray-300">Kids</span>
          <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300" />
          <div className="cursor-pointer">
            <User className="w-6 h-6 rounded-md bg-gray-600 p-1" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
