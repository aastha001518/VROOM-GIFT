import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="w-full border-t border-[#e4e2dd] bg-[#fbf9f5]">
      <div className="mx-auto flex h-[64px] w-full max-w-[1600px] items-center justify-between px-4 text-[#626168] sm:px-6 lg:px-10 xl:px-12">
        <Link
          to="/"
          className="font-display text-[11px] font-bold tracking-[1.4px] transition-colors hover:text-[#17181c]"
        >
          VROOM &amp; GIFT
        </Link>
        <div className="font-display flex items-center gap-[24px] text-[13px] font-medium leading-[18px]">
          <Link to="/" className="transition-colors hover:text-[#17181c]">
            Help center
          </Link>
          <Link to="/privacy" className="transition-colors hover:text-[#17181c]">
            Privacy policy
          </Link>
          <Link to="/terms" className="transition-colors hover:text-[#17181c]">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
