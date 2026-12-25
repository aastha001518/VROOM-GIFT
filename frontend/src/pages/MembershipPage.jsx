import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../hooks/useAuth.js";

const FALLBACK_TIERS = [
  {
    slug: "grid_pass",
    name: "Fan",
    price_monthly: 5,
    badge: "ENTRY PASS",
    tierLabel: "TIER 01",
    perks: ["5% discount", "Member offers"],
  },
  {
    slug: "paddock_club",
    name: "Premium",
    price_monthly: 10,
    badge: "MOST POPULAR",
    tierLabel: "TIER 02",
    perks: ["10% discount", "Early event access", "Merchandise offers"],
  },
  {
    slug: "vip_apex",
    name: "Elite",
    price_monthly: 20,
    badge: "PADDOCK CLUB",
    tierLabel: "TIER 03",
    perks: ["15% discount", "Priority access", "Exclusive merchandise"],
  },
];

const BENEFITS = [
  {
    title: "DISCOUNTS",
    subtitle: "Tier-rated savings",
  },
  {
    title: "EARLY ACCESS",
    subtitle: "Advanced race booking",
  },
  {
    title: "REWARDS",
    subtitle: "Points on all drops",
  },
  {
    title: "OFFERS",
    subtitle: "Bespoke atelier drops",
  },
];

export default function MembershipPage() {
  const { user, refreshUser } = useAuth();
  const [tiers, setTiers] = useState(FALLBACK_TIERS);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [submittingSlug, setSubmittingSlug] = useState("");

  useEffect(() => {
    let ignore = false;
    apiRequest("/api/memberships")
      .then((data) => {
        if (!ignore && Array.isArray(data.memberships) && data.memberships.length > 0) {
          setTiers(data.memberships);
        }
      })
      .catch(() => {
        // Keep fallback tiers if backend is offline
      });
    return () => {
      ignore = true;
    };
  }, []);

  async function handleJoin(tier) {
    setNotice("");
    setError("");
    setSubmittingSlug(tier.slug);

    try {
      const data = await apiRequest("/api/memberships/subscribe", {
        method: "POST",
        body: JSON.stringify({ tier_slug: tier.slug }),
      });
      await refreshUser();
      setNotice(data.message || `Subscribed to ${tier.name}!`);
    } catch (err) {
      setError(err.message || "Unable to update membership");
    } finally {
      setSubmittingSlug("");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-10 sm:px-6 lg:px-10 xl:px-12">
        <div className="text-center">
          <span className="font-display inline-flex items-center gap-2 rounded-[2px] border border-[#e4e2dd] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[1.2px] text-[#46464b]">
            <span className="size-1.5 rounded-full bg-[#b3261e]" />
            VROOM &amp; GIFT // MEMBERSHIP // PRIVILEGE TIERS
          </span>

          <h1 className="font-display mt-4 text-[32px] font-bold uppercase tracking-[-0.8px] text-[#17181c] sm:text-[40px]">
            CHOOSE YOUR MEMBERSHIP
          </h1>
          <p className="mt-2 text-[15px] text-[#626168]">
            Get more rewards and better experiences.
          </p>
        </div>

        <div className="mx-auto mt-6 w-full max-w-[760px]">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {tiers.map((tier, idx) => {
            const isPopular = idx === 1 || tier.badge === "MOST POPULAR";
            const isCurrent = user?.membership_tier === tier.slug;
            const perks = Array.isArray(tier.perks) ? tier.perks : [];

            return (
              <article
                key={tier.slug}
                className={`relative flex flex-col justify-between rounded-[4px] border bg-white p-6 ${
                  isPopular
                    ? "border-[#b3261e] shadow-sm"
                    : "border-[#e4e2dd]"
                }`}
              >
                {isPopular && (
                  <span className="font-display absolute -top-3 left-1/2 -translate-x-1/2 rounded-[2px] bg-[#b3261e] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[1px] text-white">
                    MOST POPULAR
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[1px]">
                    <span
                      className={`font-display ${
                        isPopular ? "text-[#b3261e]" : "text-[#626168]"
                      }`}
                    >
                      {tier.badge || "MEMBER TIER"}
                    </span>
                    <span
                      className={`font-display ${
                        isPopular ? "text-[#b3261e]" : "text-[#626168]"
                      }`}
                    >
                      TIER 0{idx + 1}
                    </span>
                  </div>

                  <h2 className="font-display mt-4 text-[22px] font-bold uppercase text-[#17181c]">
                    {tier.name}
                  </h2>

                  <p className="font-display mt-2 flex items-baseline gap-1 text-[#17181c]">
                    <span className="text-[38px] font-bold leading-none">
                      ${Number(tier.price_monthly).toFixed(0)}
                    </span>
                    <span className="text-[12px] font-bold uppercase tracking-[0.8px] text-[#626168]">
                      / MONTH
                    </span>
                  </p>

                  <ul className="mt-6 flex flex-col gap-2.5 border-t border-[#e4e2dd] pt-5 text-[14px] text-[#46464b]">
                    {perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2.5">
                        <span className="size-1.5 shrink-0 rounded-full bg-[#b3261e]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  {user ? (
                    <Button
                      variant={isPopular ? "primary" : "outline"}
                      disabled={isCurrent || submittingSlug === tier.slug}
                      onClick={() => handleJoin(tier)}
                      className="w-full"
                    >
                      {isCurrent
                        ? "Current Tier"
                        : submittingSlug === tier.slug
                          ? "Updating..."
                          : "Join"}
                    </Button>
                  ) : (
                    <Button
                      as={Link}
                      to="/login"
                      variant={isPopular ? "primary" : "outline"}
                      className="w-full"
                    >
                      Join
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Benefits Strip */}
        <section className="mt-12 border-t border-[#e4e2dd] pt-8">
          <div className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[1px] text-[#46464b]">
            <span className="font-display">MEMBERSHIP BENEFITS</span>
            <span className="font-display">4 PRIVILEGE METRICS</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((item) => (
              <div
                key={item.title}
                className="rounded-[4px] border border-[#e4e2dd] bg-white p-4"
              >
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.8px] text-[#17181c]">
                  {item.title}
                </p>
                <p className="mt-1 text-[13px] text-[#626168]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
