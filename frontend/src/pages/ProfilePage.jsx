import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import AvatarUploader from "../components/profile/AvatarUploader.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function ProfilePage() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="auth" />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12 lg:px-10 xl:px-12">
        <div className="border-b border-[#e4e2dd] pb-5">
          <p className="font-display text-[11px] font-bold uppercase tracking-[1.65px] text-[#b3261e]">
            PADDOCK PROFILE
          </p>
          <h1 className="font-display mt-2 text-[32px] font-bold tracking-[-1px] text-[#17181c] sm:text-[40px]">
            Your profile
          </h1>
          <p className="mt-1 text-[14px] text-[#626168]">
            Manage your paddock avatar and account information.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-[4px] border border-[#e4e2dd] bg-white p-6 sm:p-8">
            <h2 className="font-display text-[18px] font-bold uppercase tracking-[-0.2px] text-[#17181c]">
              Profile picture
            </h2>
            <p className="mt-1 text-[13px] text-[#626168]">
              {isAdmin
                ? "Optional for admin accounts. JPG, PNG or WebP up to 2 MB."
                : "Mandatory for member accounts. JPG, PNG or WebP up to 2 MB."}
            </p>
            <div className="mt-5">
              <AvatarUploader />
            </div>
          </section>

          <section className="flex flex-col justify-between rounded-[4px] border border-[#e4e2dd] bg-white p-6 sm:p-8">
            <div>
              <h2 className="font-display text-[18px] font-bold uppercase tracking-[-0.2px] text-[#17181c]">
                Account details
              </h2>
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[14px]">
                <dt className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#626168]">
                  Name
                </dt>
                <dd className="font-medium text-[#17181c]">{user.name}</dd>

                <dt className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#626168]">
                  Email
                </dt>
                <dd className="break-all font-medium text-[#17181c]">
                  {user.email}
                </dd>

                <dt className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#626168]">
                  Role
                </dt>
                <dd className="font-display font-bold uppercase text-[#b3261e]">
                  {user.role}
                </dd>

                <dt className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#626168]">
                  Membership
                </dt>
                <dd className="font-medium capitalize text-[#17181c]">
                  {(user.membership_tier || "none").replace("_", " ")}
                </dd>

                <dt className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#626168]">
                  Member since
                </dt>
                <dd className="font-medium text-[#17181c]">
                  {new Date(user.created_at).toLocaleDateString()}
                </dd>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#e4e2dd] pt-5">
              <Button as={Link} to="/bookings" variant="dark">
                My Bookings
              </Button>
              <Button as={Link} to="/gift" variant="outline">
                Digital Gifts
              </Button>
              <Button as={Link} to="/dashboard" variant="outline">
                Dashboard
              </Button>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
