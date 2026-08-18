import {
  Activity,
  Dumbbell,
  House,
  Info,
  LayoutDashboard,
  Menu,
  Salad,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useState } from "react";

const pages = [
  {
    name: "Home",
    path: "/",
    icon: House,
  },
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Diet Pal",
    path: "/diet-pal",
    icon: Salad,
  },
  {
    name: "Know More",
    path: "/know-more",
    icon: Dumbbell,
  },
  {
    name: "About Us",
    path: "/about-us",
    icon: Info,
  },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-[#17323A]/10 bg-[#FFEBD3]/90 backdrop-blur-xl">

      <div className="mx-auto flex min-h-15.5 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        <div className="flex items-center gap-2">

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#67A2C5] text-white">
            <Activity size={18} />
          </div>

          <span className="hidden text-sm font-bold md:block">
            GuardianGo
          </span>

        </div>

        {/* DESKTOP NAV */}
        <div className="hidden items-center gap-1 lg:flex">

          {pages.map((page) => {
            const Icon = page.icon;

            return (
              <NavLink
                key={page.path}
                to={page.path}
                end={page.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#17323A] text-white"
                      : "text-[#17323A]/65 hover:bg-white/70 hover:text-[#17323A]"
                  }`
                }
              >
                <Icon size={16} />
                {page.name}
              </NavLink>
            );
          })}

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-xl bg-white/70 p-2.5 lg:hidden"
        >
          {mobileOpen ? (
            <X size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>

      </div>

      {/* MOBILE NAV */}
      {mobileOpen && (
        <div className="border-t border-[#17323A]/10 px-4 pb-4 lg:hidden">

          <div className="mx-auto max-w-7xl space-y-1 pt-3">

            {pages.map((page) => {
              const Icon = page.icon;

              return (
                <NavLink
                  key={page.path}
                  to={page.path}
                  end={page.path === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${
                      isActive
                        ? "bg-[#17323A] text-white"
                        : "hover:bg-white/70"
                    }`
                  }
                >
                  <Icon size={17} />
                  {page.name}
                </NavLink>
              );
            })}

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;