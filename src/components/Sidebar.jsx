import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Users,
  BookMarked,
  RotateCcw,
  BarChart3,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: <LayoutDashboard size={20} />,
    path: "/dashboard",
  },
  {
    name: "Books",
    icon: <BookOpen size={20} />,
    path: "/books",
  },
  {
    name: "Students",
    icon: <Users size={20} />,
    path: "/students",
  },
  {
    name: "Issue Book",
    icon: <BookMarked size={20} />,
    path: "/issue-book",
  },
  {
    name: "Return Book",
    icon: <RotateCcw size={20} />,
    path: "/return-book",
  },
  {
    name: "Reports",
    icon: <BarChart3 size={20} />,
    path: "/reports",
  },
  {
    name: "Settings",
    icon: <Settings size={20} />,
    path: "/settings",
  },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen">
      <div className="text-center py-6 border-b border-slate-700">
        <h2 className="text-2xl font-bold">📚 Library LMS</h2>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-4 transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;