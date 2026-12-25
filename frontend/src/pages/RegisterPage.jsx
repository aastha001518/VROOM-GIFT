import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { useAuth } from "../hooks/useAuth.js";
import showPasswordIcon from "../assets/icon-eye.svg";
import continueArrowIcon from "../assets/icon-arrow-white.svg";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  function handleAvatarChange(e) {
    const chosen = e.target.files[0];
    setError("");
    if (!chosen) {
      setAvatarFile(null);
      setAvatarPreview("");
      return;
    }
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      setAvatarFile(null);
      setAvatarPreview("");
      setError("Profile picture must be a JPG, PNG, or WebP image.");
      return;
    }
    if (chosen.size > MAX_SIZE) {
      setAvatarFile(null);
      setAvatarPreview("");
      setError("Profile picture must be smaller than 2 MB.");
      return;
    }
    setAvatarFile(chosen);
    setAvatarPreview(URL.createObjectURL(chosen));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!avatarFile) {
      setError("Profile picture is mandatory to create a member account.");
      return;
    }

    if (!agreeToTerms) {
      setError("Please agree to the Terms and Privacy Policy.");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("password", password);
      formData.append("agreeToTerms", String(agreeToTerms));
      formData.append("avatar", avatarFile);

      await register(formData);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to create account");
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
              02 / ACCOUNT SETUP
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
              Join the paddock.
            </h2>

            <p className="font-display text-[16px] font-normal leading-[23px] text-[#d4d0c8]">
              Book race experiences, send digital gifts and manage your
              membership.
            </p>
          </div>
        </section>

        {/* Right Registration Panel */}
        <section className="flex w-full max-w-[496px] flex-col justify-center gap-[22px] rounded-[4px] border border-[#e4e2dd] bg-white px-[32px] py-[28px] sm:px-[40px]">
          <div className="flex flex-col gap-[8px]">
            <p className="font-display text-[11px] font-bold leading-[16px] tracking-[1.65px] text-[#b3261e]">
              ACCOUNT SETUP
            </p>
            <h1 className="font-display text-[36px] font-bold leading-[42px] tracking-[-1.5px] text-[#17181c] sm:text-[42px] sm:leading-[46px]">
              Create an account
            </h1>
            <p className="font-display text-[16px] font-normal leading-[23px] text-[#626168]">
              Get started with Vroom &amp; Gift.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[16px]">
            {error && (
              <div className="rounded-[4px] border border-[#b3261e]/30 bg-[#ffdad5]/40 px-3.5 py-2.5 text-[13px] font-medium text-[#b3261e]">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-[7px]">
              <span className="font-display text-[11px] font-bold leading-[16px] tracking-[1.15px] text-[#17181c]">
                PROFILE PICTURE <span className="text-[#b3261e]">*</span>
              </span>
              <div className="flex items-center gap-3 rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] p-3">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Profile preview"
                    className="size-12 shrink-0 rounded-full border border-[#e4e2dd] object-cover"
                  />
                ) : (
                  <div className="font-display flex size-12 shrink-0 items-center justify-center rounded-full border border-[#e4e2dd] bg-[#17181c] text-[11px] font-bold text-white">
                    PHOTO
                  </div>
                )}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleAvatarChange}
                  required
                  aria-label="Profile picture (required)"
                  className="w-full text-xs text-[#46464b] file:mr-3 file:cursor-pointer file:rounded-[4px] file:border-0 file:bg-[#17181c] file:px-3 file:py-1.5 file:text-[11px] file:font-bold file:uppercase file:text-white hover:file:bg-black"
                />
              </div>
              <span className="text-[11px] text-[#626168]">
                Required for members · JPG, PNG or WebP (max 2 MB)
              </span>
            </div>

            <label className="flex flex-col gap-[7px]">
              <span className="font-display text-[11px] font-bold leading-[16px] tracking-[1.15px] text-[#17181c]">
                FULL NAME
              </span>
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                className="font-display h-[50px] w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-[14px] text-[14px] leading-[20px] text-[#17181c] placeholder:text-[#626168] focus:border-[#17181c] focus:outline-none"
              />
            </label>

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
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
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

            <div className="flex items-center gap-[8px]">
              <input
                id="agree-terms"
                type="checkbox"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="size-[16px] shrink-0 cursor-pointer rounded-[3px] border border-[#85818a] accent-[#b3261e]"
              />
              <label
                htmlFor="agree-terms"
                className="font-display cursor-pointer text-[14px] leading-[20px] text-[#17181c]"
              >
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="font-bold text-[#b3261e] underline"
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="font-bold text-[#b3261e] underline"
                >
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="font-display flex h-[50px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[4px] bg-[#b3261e] text-[13px] font-bold leading-[18px] tracking-[1.25px] text-white transition hover:bg-[#961f18] disabled:opacity-60"
            >
              <span>{submitting ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}</span>
              <img
                src={continueArrowIcon}
                alt=""
                className="size-[20px]"
              />
            </button>
          </form>

          <div className="flex flex-col gap-[16px]">
            <div className="h-px w-full bg-[#e4e2dd]" />
            <p className="font-display flex items-center justify-center gap-[6px] text-[14px] leading-[20px]">
              <span className="text-[#626168]">Already have an account?</span>
              <Link
                to="/login"
                className="font-bold text-[#b3261e] underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
