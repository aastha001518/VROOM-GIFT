import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import logoImg from "../assets/vroom-logo.png";
import bagHomeIcon from "../assets/icon-bag.svg";
import userHomeIcon from "../assets/icon-user.svg";
import bagAuthIcon from "../assets/icon-bag-auth.svg";
import userAuthIcon from "../assets/icon-user-auth.svg";

const NAV_ITEMS = [
  { label: "HOME", to: "/", key: "home" },
  { label: "EVENTS", to: "/#featured-events", key: "events" },
  { label: "MERCHANDISE", to: "/#featured-events", key: "merchandise" },
  { label: "MEMBERSHIP", to: "/#featured-events", key: "membership" },
  { label: "GIFT", to: "/#featured-events", key: "gift" },
];

export default function SiteHeader({ variant = "home", cartCount = 0 }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isHomeVariant = variant === "home";
  const isHomeRoute = location.pathname === "/";

  async function handleLogout() {
    await logout();
    setMenuOpen(false);
    navigate("/login");
  }

  return (
    <header
      className={
        isHomeVariant
          ? "sticky top-0 z-30 h-[65px] w-full border-b border-[#e4e2de] bg-[#fbf9f5]"
          : "w-full border-b border-[#e5e1d8] bg-[#fbf9f5]"
      }
    >
      <div
        className={
          isHomeVariant
            ? "mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-6 md:px-[48px]"
            : "mx-auto flex h-[80px] max-w-[1440px] items-center justify-between px-6 md:px-[48px]"
        }
      >
        {isHomeVariant ? (
          <>
            <Link to="/" className="relative block h-[32px] w-[79.92px] shrink-0">
              <img
                src={logoImg}
                alt="Vroom & Gift"
                className="h-full w-full object-contain"
              />
            </Link>

            <nav className="hidden h-full items-center gap-[24px] md:flex">
              {NAV_ITEMS.map((item) => {
                const active = item.key === "home" && isHomeRoute;
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    className={`font-display flex h-full items-center text-[12px] font-semibold uppercase tracking-[0.96px] transition-colors ${
                      active
                        ? "border-b-2 border-[#b4271f] pb-[2px] text-[#1b1c1a]"
                        : "text-[#46464b] hover:text-[#1b1c1a]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </>
        ) : (
          <div className="flex items-center gap-[40px]">
            <Link to="/" className="relative block h-[32px] w-[79.92px] shrink-0">
              <img
                src={logoImg}
                alt="Vroom & Gift"
                className="h-full w-full object-contain"
              />
            </Link>

            <nav className="hidden items-center gap-[32px] pl-[24px] md:flex">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  className="font-display text-[14px] font-bold tracking-[0.7px] text-[#17181c] transition-colors hover:text-[#b3261e]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}

        <div className="relative flex items-center gap-[16px] md:gap-[24px]">
          <Link
            to="/#featured-events"
            aria-label="Cart"
            className="relative flex items-center justify-center p-[4px]"
          >
            <img
              src={isHomeVariant ? bagHomeIcon : bagAuthIcon}
              alt="Cart"
              className={isHomeVariant ? "h-[16.667px] w-[13.333px]" : "size-[20px]"}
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
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full bg-[#17181c] px-3 py-1.5 text-white transition hover:bg-black"
                title={user.email}
              >
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.6px]">
                  {user.name.split(" ")[0]}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-[44px] z-40 w-56 rounded-[4px] border border-[#e4e2dd] bg-white p-3 shadow-lg">
                  <p className="font-display text-[12px] font-bold text-[#17181c]">
                    {user.name}
                  </p>
                  <p className="mb-3 truncate text-[12px] text-[#626168]">
                    {user.email}
                  </p>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="font-display w-full rounded-[4px] bg-[#b3261e] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.9px] text-white transition hover:bg-[#961f18]"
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
              className={`flex items-center justify-center rounded-full transition hover:opacity-90 ${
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
        </div>
      </div>
    </header>
  );
}
