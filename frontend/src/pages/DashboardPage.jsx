import { Link } from "react-router-dom";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import Avatar from "../components/ui/Avatar.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../hooks/useAuth.js";

function formatCreatedAt(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
}

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-10 sm:px-6 sm:py-14 lg:px-10 xl:px-12">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#e4e2dd] pb-6">
          <div className="flex items-center gap-4">
            <Avatar user={user} size="md" />
            <div>
              <p className="font-display text-[11px] font-bold tracking-[1.65px] text-[#b3261e]">
                MEMBER DASHBOARD
              </p>
              <h1 className="font-display mt-1 text-[32px] font-bold leading-tight tracking-[-1.2px] sm:text-[44px]">
                Welcome, {user.name}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button as={Link} to="/profile" variant="outline">
              Profile Picture
            </Button>
            <Button as={Link} to="/bookings" variant="dark">
              My Bookings
            </Button>
            {isAdmin && (
              <Button as={Link} to="/admin/events">
                Manage Events
              </Button>
            )}
          </div>
        </div>

        <section
          aria-label="Account details"
          className="mt-8 grid gap-px overflow-hidden rounded-[4px] border border-[#e4e2dd] bg-[#e4e2dd] sm:grid-cols-2 lg:grid-cols-3"
        >
          <div className="bg-white p-6 sm:p-8">
            <p className="font-display text-[11px] font-bold tracking-[1.15px] text-[#626168]">
              FULL NAME
            </p>
            <p className="mt-3 text-[20px] font-semibold">{user.name}</p>
          </div>

          <div className="bg-white p-6 sm:p-8">
            <p className="font-display text-[11px] font-bold tracking-[1.15px] text-[#626168]">
              ROLE
            </p>
            <p className="mt-3 text-[20px] font-semibold capitalize text-[#b3261e]">
              {user.role || "Member"}
            </p>
          </div>

          <div className="bg-white p-6 sm:col-span-2 sm:p-8 lg:col-span-1">
            <p className="font-display text-[11px] font-bold tracking-[1.15px] text-[#626168]">
              ACCOUNT CREATED
            </p>
            <p className="mt-3 text-[18px] font-semibold">
              <time dateTime={user.created_at || undefined}>
                {formatCreatedAt(user.created_at)}
              </time>
            </p>
          </div>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/events"
            className="rounded-[4px] border border-[#e4e2dd] bg-white p-5 transition hover:border-[#17181c]"
          >
            <p className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#b3261e]">
              01 // RACES
            </p>
            <h2 className="font-display mt-2 text-[18px] font-bold">
              Upcoming Events
            </h2>
            <p className="mt-1 text-[13px] text-[#626168]">
              Browse race watch parties &amp; download event guide PDFs.
            </p>
          </Link>

          <Link
            to="/bookings"
            className="rounded-[4px] border border-[#e4e2dd] bg-white p-5 transition hover:border-[#17181c]"
          >
            <p className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#b3261e]">
              02 // RESERVATIONS
            </p>
            <h2 className="font-display mt-2 text-[18px] font-bold">
              My Bookings
            </h2>
            <p className="mt-1 text-[13px] text-[#626168]">
              Create, update seating tiers, or cancel your race passes.
            </p>
          </Link>

          <Link
            to="/gift"
            className="rounded-[4px] border border-[#e4e2dd] bg-white p-5 transition hover:border-[#17181c]"
          >
            <p className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#b3261e]">
              03 // DIGITAL GIFTS
            </p>
            <h2 className="font-display mt-2 text-[18px] font-bold">
              Gift Vouchers
            </h2>
            <p className="mt-1 text-[13px] text-[#626168]">
              Send, edit, delete, or redeem paddock gift codes.
            </p>
          </Link>

          <Link
            to="/merchandise"
            className="rounded-[4px] border border-[#e4e2dd] bg-white p-5 transition hover:border-[#17181c]"
          >
            <p className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#b3261e]">
              04 // ATELIER
            </p>
            <h2 className="font-display mt-2 text-[18px] font-bold">
              Merchandise
            </h2>
            <p className="mt-1 text-[13px] text-[#626168]">
              Explore official motorsport apparel and paddock gear.
            </p>
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
