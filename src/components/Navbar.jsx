import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 border-b">
      {/* Left Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Library Management System
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="ml-2 bg-transparent outline-none"
          />
        </div>

        {/* Notification */}
        <button className="relative">
          <Bell className="text-gray-700" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
            3
          </span>
        </button>

        {/* Profile */}
        <button>
          <UserCircle size={34} className="text-blue-600" />
        </button>
      </div>
    </header>
  );
}

export default Navbar;