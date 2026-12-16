import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Button from "../components/ui/Button.jsx";

export default function Forbidden() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="auth" />

      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <p className="font-display text-[64px] font-bold leading-none text-[#b3261e]">
          403
        </p>
        <h1 className="font-display mt-4 text-[28px] font-bold tracking-[-0.5px] text-[#17181c]">
          Access denied
        </h1>
        <p className="mt-2 max-w-[420px] text-[15px] text-[#626168]">
          Your account does not have permission to open this page. Admin access is
          required.
        </p>
        <div className="mt-8 flex gap-3">
          <Button as={Link} to="/dashboard">
            Back to dashboard
          </Button>
          <Button as={Link} to="/" variant="outline">
            Home
          </Button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
