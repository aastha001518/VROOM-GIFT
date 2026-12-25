import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Avatar from "./ui/Avatar.jsx";
import logoImg from "../assets/vroom-logo.png";
import bagHomeIcon from "../assets/icon-bag.svg";
import userHomeIcon from "../assets/icon-user.svg";
import bagAuthIcon from "../assets/icon-bag-auth.svg";
import userAuthIcon from "../assets/icon-user-auth.svg";

const NAV_ITEMS = [
  { label: "HOME", to: "/", key: "home" },
  { label: "EVENTS", to: "/events", key: "events" },
  { label: "MERCHANDISE", to: "/merchandise", key: "merchandise" },
  { label: "MEMBERSHIP", to: "/membership", key: "membership" },
  { label: "GIFT", to: "/gift", key: "gift" },
];

export default function SiteHeader({ variant = "home", cartCount = 0 }) {
  const { user, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeVariant = variant === "home";

  async function handleLogout() {
    await logout();
    setMenuOpen(false);
    setMobileOpen(false);
    navigate("/login");
  }

  return (
    <header
      className={
        isHomeVariant
          ? "sticky top-0 z-30 w-full border-b border-[#e4e2de] bg-[#fbf9f5]"
          : "w-full border-b border-[#e5e1d8] bg-[#fbf9f5]"
      }
    >
      <div
        className={`mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-12 ${
          isHomeVariant ? "h-[64px]" : "h-[80px]"
        }`}
      >
        <div className="flex items-center gap-6 lg:gap-10">
          <Link to="/" className="relative block h-[32px] w-[79.92px] shrink-0">
            <img
              src={logoImg}
              alt="Vroom & Gift"
              className="h-full w-full object-contain"
            />
          </Link>

          <nav className="hidden h-full items-center gap-5 md:flex lg:gap-7">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  className={`font-display flex items-center text-[12px] font-semibold uppercase tracking-[0.96px] transition-colors lg:text-[13px] ${
                    active
                      ? "border-b-2 border-[#b4271f] py-1 text-[#1b1c1a]"
                      : "text-[#46464b] hover:text-[#1b1c1a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {user && (
              <Link
                to="/bookings"
                className={`font-display flex items-center text-[12px] font-semibold uppercase tracking-[0.96px] transition-colors lg:text-[13px] ${
                  location.pathname === "/bookings"
                    ? "border-b-2 border-[#b4271f] py-1 text-[#1b1c1a]"
                    : "text-[#46464b] hover:text-[#1b1c1a]"
                }`}
              >
                BOOKINGS
              </Link>
            )}
          </nav>
        </div>

        <div className="relative flex items-center gap-4 md:gap-5">
          <Link
            to="/bookings"
            aria-label="Bookings and bag"
            className="relative flex items-center justify-center p-[4px]"
          >
            <img
              src={isHomeVariant ? bagHomeIcon : bagAuthIcon}
              alt="Bookings"
              className={
                isHomeVariant ? "h-[16.667px] w-[13.333px]" : "size-[20px]"
              }
            />
            <span
              className={`font-display absolute flex size-[16px] items-center justify-center rounded-full text-[10px] font-bold leading-none text-white ${
                isHomeVariant
                  ? "-right-[4px] -top-[4px] bg-[#b4271f]"
                  : "-right-[8px] -top-[6px] bg-[#b3261e]"
              }`}
            >
              {cartCount}
            </span>
          </Link>

          {user ? (
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-[#e4e2dd] bg-white py-1 pl-1 pr-3 transition hover:border-[#17181c]"
                title={user.email}
              >
                <Avatar user={user} size="sm" />
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.6px] text-[#17181c]">
                  {user.name.split(" ")[0]}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-[46px] z-40 w-60 rounded-[4px] border border-[#e4e2dd] bg-white p-3 shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <Avatar user={user} size="sm" />
                    <div className="min-w-0">
                      <p className="font-display truncate text-[12px] font-bold text-[#17181c]">
                        {user.name}
                      </p>
                      <p className="truncate text-[11px] text-[#626168]">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <p className="font-display mb-2 mt-2 text-[10px] font-bold uppercase tracking-[0.8px] text-[#b3261e]">
                    ROLE: {user.role}
                  </p>

                  <div className="mb-2 flex flex-col gap-1 border-t border-[#e4e2dd] pt-2">
                    <Link
                      to="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="font-display rounded-[4px] px-2 py-1.5 text-[12px] font-bold text-[#17181c] hover:bg-[#fbf9f5]"
                    >
                      My Profile &amp; Photo
                    </Link>
                    <Link
                      to="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="font-display rounded-[4px] px-2 py-1.5 text-[12px] font-bold text-[#17181c] hover:bg-[#fbf9f5]"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/bookings"
                      onClick={() => setMenuOpen(false)}
                      className="font-display rounded-[4px] px-2 py-1.5 text-[12px] font-bold text-[#17181c] hover:bg-[#fbf9f5]"
                    >
                      My Bookings
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin/events"
                        onClick={() => setMenuOpen(false)}
                        className="font-display rounded-[4px] px-2 py-1.5 text-[12px] font-bold text-[#b3261e] hover:bg-[#fbf9f5]"
                      >
                        Admin Events
                      </Link>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="font-display w-full cursor-pointer rounded-[4px] bg-[#b3261e] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.9px] text-white transition hover:bg-[#961f18]"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              aria-label="Member login"
              className={`hidden items-center justify-center rounded-full transition hover:opacity-90 md:flex ${
                isHomeVariant
                  ? "size-[32px] bg-black"
                  : "size-[36px] bg-[#17181c]"
              }`}
            >
              <img
                src={isHomeVariant ? userHomeIcon : userAuthIcon}
                alt="Account"
                className={isHomeVariant ? "size-[12px]" : "size-[16px]"}
              />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className="font-display rounded-[4px] border border-[#e4e2dd] bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.8px] text-[#17181c] md:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e4e2dd] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`font-display rounded-[4px] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.8px] ${
                  location.pathname === item.to
                    ? "bg-[#fbf9f5] text-[#b3261e]"
                    : "text-[#17181c]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {user ? (
              <div className="mt-2 flex flex-col gap-2 border-t border-[#e4e2dd] pt-3">
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-1.5"
                >
                  <Avatar user={user} size="sm" />
                  <span className="font-display text-[12px] font-bold text-[#17181c]">
                    {user.name} (Profile)
                  </span>
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="font-display px-3 py-1.5 text-[12px] font-bold text-[#17181c]"
                >
                  Dashboard
                </Link>
                <Link
                  to="/bookings"
                  onClick={() => setMobileOpen(false)}
                  className="font-display px-3 py-1.5 text-[12px] font-bold text-[#17181c]"
                >
                  My Bookings
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin/events"
                    onClick={() => setMobileOpen(false)}
                    className="font-display px-3 py-1.5 text-[12px] font-bold text-[#b3261e]"
                  >
                    Admin Events
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="font-display mt-1 rounded-[4px] bg-[#b3261e] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.9px] text-white"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="mt-2 flex gap-2 border-t border-[#e4e2dd] pt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="font-display flex-1 rounded-[4px] border border-[#e4e2dd] py-2 text-center text-[12px] font-bold uppercase text-[#17181c]"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="font-display flex-1 rounded-[4px] bg-[#b3261e] py-2 text-center text-[12px] font-bold uppercase text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
