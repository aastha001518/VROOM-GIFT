import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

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
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col px-6 py-12 sm:py-16">
        <p className="font-display text-[11px] font-bold tracking-[1.65px] text-[#b3261e]">
          MEMBER DASHBOARD
        </p>
        <h1 className="font-display mt-3 text-[36px] font-bold leading-tight tracking-[-1.5px] sm:text-[48px]">
          Welcome, {user.name}
        </h1>
        <p className="mt-3 max-w-[620px] text-[16px] leading-6 text-[#626168]">
          Your Vroom &amp; Gift account details.
        </p>

        <section
          aria-label="Account details"
          className="mt-10 grid gap-px overflow-hidden rounded-[4px] border border-[#e4e2dd] bg-[#e4e2dd] sm:grid-cols-2"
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
            <p className="mt-3 text-[20px] font-semibold capitalize">
              {user.role || "Member"}
            </p>
          </div>
          <div className="bg-white p-6 sm:col-span-2 sm:p-8">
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
      </main>

      <SiteFooter />
    </div>
  );
}
