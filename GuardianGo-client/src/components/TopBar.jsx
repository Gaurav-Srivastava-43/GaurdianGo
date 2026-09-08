import {
  CircleUserRound,
  LogIn,
  Wifi,
} from "lucide-react";
import { Link } from "react-router-dom";

function TopBar() {
  const isLoggedIn = true;

  return (
    <header className="border-b border-[#17323A]/10 bg-[#FFEBD3]/90 backdrop-blur-xl">

      <div className="mx-auto flex min-h-19.5 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* BRAND */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <div className="h-12 w-12 overflow-hidden rounded-2xl bg-white shadow-sm">
            <img
              src="/guardian-go-logo.png"
              alt="GuardianGo"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              GuardianGo
            </h1>

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17323A]/50">
              Predict. Prevent. Protect.
            </p>
          </div>

        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2">

          {isLoggedIn && (
            <div className="hidden items-center gap-2 rounded-full bg-[#9BCEC1]/35 px-3 py-2 text-xs font-semibold sm:flex">

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              Device Connected

              <Wifi size={14} />

            </div>
          )}

          {isLoggedIn ? (
              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-sm font-semibold shadow-sm transition hover:bg-white"
              >
                <CircleUserRound size={19} />

                <span className="hidden sm:inline">
                  My Profile
                </span>
              </button>
            ) : (
            <button className="flex items-center gap-2 rounded-full bg-[#17323A] px-4 py-2.5 text-sm font-semibold text-white">
              <LogIn size={17} />
              Sign In / Sign Up
            </button>
          )}

        </div>

      </div>

    </header>
  );
}

export default TopBar;