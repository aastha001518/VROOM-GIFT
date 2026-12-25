import { Link } from "react-router-dom";
import SiteHeader from "./SiteHeader.jsx";
import SiteFooter from "./SiteFooter.jsx";

export default function LegalDocumentLayout({
  eyebrow,
  passCode,
  title,
  subtitle,
  lastUpdated,
  activeTab,
  sections,
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="auth" />

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-10 sm:px-6 md:py-14 lg:px-10 xl:px-12">
        {/* Top Editorial Banner */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e4e2dd] pb-6">
          <div>
            <div className="flex items-center gap-[9px]">
              <span className="h-[2px] w-[19px] bg-[#b3261e]" />
              <span className="font-display text-[11px] font-bold uppercase tracking-[1.65px] text-[#b3261e]">
                {eyebrow}
              </span>
            </div>
            <h1 className="font-display mt-2 text-[34px] font-bold leading-[1.1] tracking-[-1.2px] text-[#17181c] sm:text-[42px]">
              {title}
            </h1>
            <p className="mt-2 max-w-[640px] text-[15px] leading-[24px] text-[#626168]">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/terms"
              className={`font-display rounded-[4px] border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.8px] transition ${
                activeTab === "terms"
                  ? "border-[#17181c] bg-[#17181c] text-white"
                  : "border-[#e4e2dd] bg-white text-[#17181c] hover:border-[#17181c]"
              }`}
            >
              Terms of Service
            </Link>
            <Link
              to="/privacy"
              className={`font-display rounded-[4px] border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.8px] transition ${
                activeTab === "privacy"
                  ? "border-[#17181c] bg-[#17181c] text-white"
                  : "border-[#e4e2dd] bg-white text-[#17181c] hover:border-[#17181c]"
              }`}
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Sticky Paddock Summary & Index */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-[4px] bg-[#17181c] p-6 text-[#fbf9f5]">
              <div className="font-display flex items-center justify-between border-b border-white/10 pb-4 text-[11px] font-bold tracking-[1.3px]">
                <span className="text-white">PADDOCK PASS</span>
                <span className="text-[#c5c1b9]">{passCode}</span>
              </div>

              <p className="font-display mt-5 text-[11px] font-bold uppercase tracking-[1.1px] text-[#f18a80]">
                LAST UPDATED
              </p>
              <p className="font-display mt-1 text-[18px] font-bold">
                {lastUpdated}
              </p>
              <p className="mt-3 text-[13px] leading-[20px] text-[#d4d0c8]">
                Applies to all Vroom &amp; Gift race watch-party bookings,
                digital gift codes, merchandise orders, and member accounts.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
                <Link
                  to="/register"
                  className="font-display rounded-[4px] bg-[#b3261e] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.9px] text-white transition hover:bg-[#961f18]"
                >
                  Create Account
                </Link>
                <Link
                  to="/"
                  className="font-display rounded-[4px] border border-white/20 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.9px] text-white transition hover:border-white"
                >
                  Back to Home
                </Link>
              </div>
            </div>

            <nav className="rounded-[4px] border border-[#e4e2dd] bg-white p-5">
              <p className="font-display mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-[#626168]">
                SECTIONS
              </p>
              <ul className="flex flex-col gap-2">
                {sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-display flex items-baseline gap-2 text-[13px] font-medium text-[#46464b] transition hover:text-[#b3261e]"
                    >
                      <span className="text-[11px] font-bold text-[#b3261e]">
                        0{idx + 1}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Right Legal Content */}
          <article className="flex flex-col gap-6 rounded-[4px] border border-[#e4e2dd] bg-white p-6 sm:p-10 lg:col-span-8">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="border-b border-[#e4e2dd] pb-6 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display rounded-[2px] bg-[#ffdad5]/40 px-2 py-0.5 text-[11px] font-bold tracking-[0.8px] text-[#b3261e]">
                    0{idx + 1}
                  </span>
                  <h2 className="font-display text-[20px] font-bold tracking-[-0.4px] text-[#17181c]">
                    {section.heading}
                  </h2>
                </div>
                <div className="mt-3 flex flex-col gap-2.5 text-[14px] leading-[22px] text-[#46464b]">
                  {section.paragraphs.map((text, pIdx) => (
                    <p key={pIdx}>{text}</p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
