import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import showPasswordIcon from "../assets/icon-eye.svg";
import continueArrowIcon from "../assets/icon-arrow-white.svg";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfoMessage("");
    setSubmitting(true);

    try {
      await login({ email, password, rememberMe });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to log in");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="auth" />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col items-center justify-center gap-10 px-4 py-12 sm:px-6 lg:flex-row lg:gap-[64px] lg:px-10">
        {/* Left Paddock Pass Card */}
        <section className="flex h-[288px] w-full max-w-[544px] flex-col overflow-hidden rounded-[4px] bg-[#17181c]">
          <div className="font-display flex h-[64px] items-center justify-between px-[28px] font-bold">
            <span className="text-[12px] leading-[16px] tracking-[1.5px] text-white">
              PADDOCK PASS
            </span>
            <span className="text-[11px] leading-[16px] tracking-[1.1px] text-[#c5c1b9]">
              01 / MEMBER ACCESS
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-[12px] px-[28px] pb-[32px] pt-[8px]">
            <div className="flex items-center gap-[9px]">
              <span className="h-[2px] w-[19px] bg-[#f06d60]" />
              <span className="font-display text-[11px] font-bold leading-[16px] tracking-[1.05px] text-[#f18a80]">
                THE VROOM &amp; GIFT PADDOCK
              </span>
            </div>

            <h2 className="font-display text-[40px] font-bold leading-[1.06] tracking-[-2px] text-[#fbf9f5] sm:text-[49px] sm:leading-[52px]">
              Back to the grid.
            </h2>

            <p className="font-display text-[16px] font-normal leading-[23px] text-[#d4d0c8]">
              Your race bookings, digital gifts and membership in one place.
            </p>
          </div>
        </section>

        {/* Right Sign-in Panel */}
        <section className="flex min-h-[624px] w-full max-w-[496px] flex-col justify-center gap-[28px] rounded-[4px] border border-[#e4e2dd] bg-white p-[32px] sm:p-[40px]">
          <div className="flex flex-col gap-[8px]">
            <p className="font-display text-[11px] font-bold leading-[16px] tracking-[1.65px] text-[#b3261e]">
              MEMBER ACCESS
            </p>
            <h1 className="font-display text-[36px] font-bold leading-[42px] tracking-[-1.5px] text-[#17181c] sm:text-[42px] sm:leading-[46px]">
              Welcome back
            </h1>
            <p className="font-display text-[16px] font-normal leading-[23px] text-[#626168]">
              Log in to your Vroom &amp; Gift account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
            {error && (
              <div className="rounded-[4px] border border-[#b3261e]/30 bg-[#ffdad5]/40 px-3.5 py-2.5 text-[13px] font-medium text-[#b3261e]">
                {error}
              </div>
            )}

            {infoMessage && (
              <div className="rounded-[4px] border border-[#e4e2dd] bg-[#fbf9f5] px-3.5 py-2.5 text-[13px] text-[#46464b]">
                {infoMessage}
              </div>
            )}

            <label className="flex flex-col gap-[7px]">
              <span className="font-display text-[11px] font-bold leading-[16px] tracking-[1.15px] text-[#17181c]">
                EMAIL ADDRESS
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="font-display h-[50px] w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-[14px] text-[14px] leading-[20px] text-[#17181c] placeholder:text-[#626168] focus:border-[#17181c] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="font-display text-[11px] font-bold leading-[16px] tracking-[1.15px] text-[#17181c]">
                PASSWORD
              </span>
              <div className="flex h-[50px] w-full items-center rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-[14px] focus-within:border-[#17181c]">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="font-display w-full bg-transparent text-[14px] leading-[20px] text-[#17181c] placeholder:text-[#626168] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="ml-2 shrink-0 cursor-pointer"
                >
                  <img
                    src={showPasswordIcon}
                    alt=""
                    className="size-[20px]"
                  />
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-[8px]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="size-[16px] rounded-[3px] border border-[#85818a] accent-[#b3261e]"
                />
                <span className="font-display text-[14px] leading-[20px] text-[#17181c]">
                  Remember me
                </span>
              </label>

              <button
                type="button"
                onClick={() =>
                  setInfoMessage(
                    "Password reset links are sent to verified paddock emails. Contact support if you need help."
                  )
                }
                className="font-display cursor-pointer text-[14px] font-bold leading-[20px] text-[#b3261e] underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="font-display flex h-[50px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[4px] bg-[#b3261e] text-[13px] font-bold leading-[18px] tracking-[1.25px] text-white transition hover:bg-[#961f18] disabled:opacity-60"
            >
              <span>{submitting ? "LOGGING IN..." : "LOG IN"}</span>
              <img
                src={continueArrowIcon}
                alt=""
                className="size-[20px]"
              />
            </button>
          </form>

          <div className="flex flex-col gap-[20px]">
            <div className="h-px w-full bg-[#e4e2dd]" />
            <p className="font-display flex items-center justify-center gap-[6px] text-[14px] leading-[20px]">
              <span className="text-[#626168]">New to Vroom &amp; Gift?</span>
              <Link
                to="/register"
                className="font-bold text-[#b3261e] underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
