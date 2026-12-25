import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../hooks/useAuth.js";

import heroCarsImg from "../assets/hero-cars.png";
import velocityImg from "../assets/event-velocity.png";
import apexNightImg from "../assets/event-apex-night.png";
import thunderImg from "../assets/event-thunder.png";
import giftIcon from "../assets/icon-gift.svg";
import arrowRightIcon from "../assets/icon-arrow-right.svg";
import pinIcon from "../assets/icon-pin.svg";

const IMAGE_MAP = {
  "velocity-grand-prix": velocityImg,
  "apex-night-race": apexNightImg,
  "thunder-circuit": thunderImg,
};

const GALLERY_SHOTS = [
  {
    src: "/gallery/paddock-velocity.png",
    alt: "Open-wheel grand prix formula racer carving a sweeping apex",
    tag: "TRACKSIDE VIEWING",
    caption: "Grand Valley Circuit Watch Party",
  },
  {
    src: "/gallery/paddock-night.png",
    alt: "Floodlit street circuit night racing atmosphere",
    tag: "HOSPITALITY LOUNGE",
    caption: "Marina Bay Night Circuit Experience",
  },
  {
    src: "/gallery/paddock-sprint.png",
    alt: "High-speed sprint race sports cars side by side",
    tag: "SPRINT SERIES",
    caption: "Silverstone Highlands Arena Dual",
  },
];

const FALLBACK_EVENTS = [
  {
    id: 1,
    event_name: "Velocity Grand Prix",
    date_label: "OCT 18–20",
    location: "Grand Valley Circuit, Bay Area",
    starting_price: 120,
    badge: "RACE 01",
    image_key: "velocity-grand-prix",
    description:
      "Three-day paddock viewing pass with live telemetry screens, trackside lounge, and collector pass.",
  },
  {
    id: 2,
    event_name: "Apex Night Race",
    date_label: "NOV 02",
    location: "Marina Bay Street Course",
    starting_price: 165,
    badge: "NIGHT CIRCUIT",
    image_key: "apex-night-race",
    description:
      "Floodlit street circuit watch party featuring live pit-wall commentary and VIP hospitality.",
  },
  {
    id: 3,
    event_name: "Thunder Circuit",
    date_label: "NOV 24",
    location: "Silverstone Highlands Arena",
    starting_price: 95,
    badge: "SPRINT DUAL",
    image_key: "thunder-circuit",
    description:
      "High-speed sprint race screening with simulator bays, food pairings, and digital gift perks.",
  },
];

function formatDateLabel(event) {
  if (event.date_label) return event.date_label;
  if (!event.event_date) return "TBA";
  const d = new Date(event.event_date);
  if (Number.isNaN(d.getTime())) return String(event.event_date);
  return d
    .toLocaleDateString("en-US", { month: "short", day: "2-digit" })
    .toUpperCase();
}

export default function HomePage() {
  const { user } = useAuth();
  const [events, setEvents] = useState(FALLBACK_EVENTS);
  const [showAll, setShowAll] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    let ignore = false;
    async function loadEvents() {
      try {
        const query = showAll ? "/api/events" : "/api/events?featured=true";
        const data = await apiRequest(query);
        if (!ignore && Array.isArray(data.events) && data.events.length > 0) {
          setEvents(data.events);
        }
      } catch {
        // Keep fallback cards visible if backend is offline
      }
    }
    loadEvents();
    return () => {
      ignore = true;
    };
  }, [showAll]);

  function openEventModal(event) {
    setSelectedEvent(event);
    setBookingMessage("");
    setBookingError("");
  }

  async function handleQuickBook(event) {
    setBookingMessage("");
    setBookingError("");
    setBookingLoading(true);
    try {
      const data = await apiRequest("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          event_id: event.id,
          seating_tier: "Grandstand Standard",
          quantity: 1,
        }),
      });
      setCartCount((c) => c + 1);
      setBookingMessage(
        `Confirmed booking #${data.booking?.id || ""} for ${event.event_name}!`
      );
    } catch (err) {
      setBookingError(err.message || "Please log in to book this event.");
    } finally {
      setBookingLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" cartCount={cartCount} />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-[20px] sm:px-6 lg:px-10 xl:px-12">
        {/* Top Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e2de] bg-[#fbf9f5] pb-[13px]">
          <div className="flex items-center gap-[12px]">
            <div className="flex items-center gap-[6px] rounded-[4px] bg-[#b4271f] px-[8px] py-[2px]">
              <span className="size-[6px] rounded-full bg-white" />
              <span className="font-display text-[10px] font-bold uppercase leading-[14px] tracking-[1px] text-white">
                LIVE TRACK FEED
              </span>
            </div>
            <span className="text-[13px] font-semibold uppercase leading-[18px] tracking-[0.7px] text-[#46464b] sm:text-[14px]">
              GP SEASON // ROUND 14 OF 24
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-[16px] text-[13px] font-semibold leading-[18px] tracking-[0.28px] text-[#46464b] sm:gap-[24px] sm:text-[14px]">
            <span>
              GRID STATUS: <strong className="font-semibold text-[#1b1c1a]">GREEN</strong>
            </span>
            <span>
              CIRCUIT TEMP: <strong className="font-semibold text-[#1b1c1a]">31.4°C</strong>
            </span>
            <span>PADDOCK PASS V2.4</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-[32px] md:py-[48px]">
          <div className="grid grid-cols-1 items-center gap-[32px] py-[8px] lg:grid-cols-12">
            <div className="flex flex-col items-start lg:col-span-7">
              <div className="flex items-center gap-[8px]">
                <span className="size-[8px] rounded-[1px] bg-[#b4271f]" />
                <span className="font-display text-[12px] font-bold uppercase leading-[16px] tracking-[1.92px] text-[#b4271f]">
                  MOTORSPORT WATCHING &amp; DIGITAL GIFTING
                </span>
              </div>

              <h1 className="font-display mt-[16px] max-w-[680px] text-[32px] font-bold leading-[1.12] tracking-[-0.9px] text-black sm:text-[42px] xl:text-[48px]">
                <span className="block">Experience the Race.</span>
                <span className="block text-[#1b1c1a]">Share the Excitement.</span>
              </h1>

              <p className="mt-[16px] max-w-[540px] text-[16px] leading-[26px] text-[#46464b]">
                Discover race-watching events, build your experience and send
                digital gifts.
              </p>

              <div className="mt-[24px] flex flex-wrap items-center gap-[16px]">
                <Link
                  to="/events"
                  className="font-display flex items-center gap-[10px] rounded-[4px] border border-black bg-black px-[25px] py-[13px] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-white transition hover:bg-[#1b1c1a]"
                >
                  <span>EXPLORE EVENTS</span>
                  <span className="size-[6px] rounded-full bg-[#b4271f]" />
                </Link>

                <Link
                  to="/gift"
                  className="font-display flex items-center gap-[8px] rounded-[4px] border border-[#e4e2de] bg-white px-[25px] py-[13px] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-black transition hover:border-[#1b1c1a]"
                >
                  <span>SEND A GIFT</span>
                  <img
                    src={giftIcon}
                    alt=""
                    className="h-[12.667px] w-[13.333px]"
                  />
                </Link>

                <div className="border-l border-[#e4e2de] pl-[17px]">
                  <p className="text-[12px] leading-[16px] tracking-[0.12px] text-[#46464b]">
                    Instant digital delivery to any paddock pass holder
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[4px] border border-[#e4e2de] bg-white p-px lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={heroCarsImg}
                  alt="Three stylized racing cars dueling through an apex curve"
                  width="960"
                  height="600"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute left-[12px] top-[12px] rounded-[2px] bg-black/90 px-[8px] py-[4px] backdrop-blur-[2px]">
                <span className="font-display block text-[10px] font-bold uppercase leading-[14px] tracking-[0.5px] text-white">
                  CIRCUIT PREVIEW / ORIGINAL SERIES
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Events Section */}
        <section id="featured-events" className="flex flex-col gap-[12px] pb-[20px]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e2de] pb-[9px]">
            <div className="font-display flex items-baseline gap-[12px] uppercase">
              <h2 className="text-[18px] font-semibold leading-[24px] tracking-[-0.45px] text-black">
                {showAll ? "ALL RACE EVENTS" : "FEATURED EVENTS"}
              </h2>
              <span className="text-[10px] font-bold leading-[14px] tracking-[0.5px] text-[#46464b]">
                CURATED RACE EXPERIENCES
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="font-display flex cursor-pointer items-center gap-[6px] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-black transition hover:text-[#b4271f]"
            >
              <span>{showAll ? "SHOW FEATURED ONLY" : "VIEW ALL RACES"}</span>
              <img
                src={arrowRightIcon}
                alt=""
                className="size-[10.667px]"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
            {events.map((event, index) => {
              const cardImg = IMAGE_MAP[event.image_key] || velocityImg;
              const isDarkBadge =
                event.badge === "NIGHT CIRCUIT" || index === 1;
              return (
                <article
                  key={event.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#e4e2de] bg-white p-px"
                >
                  <div>
                    <div className="relative h-[165px] w-full overflow-hidden border-b border-[#e4e2de] bg-[#f0eeea]">
                      <img
                        src={cardImg}
                        alt={event.event_name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`font-display absolute left-[8px] top-[8px] rounded-[2px] border px-[7px] py-[3px] text-[10px] font-bold uppercase leading-[14px] tracking-[1.2px] ${
                          isDarkBadge
                            ? "border-black bg-black text-white"
                            : "border-[#e4e2de] bg-white/90 text-black"
                        }`}
                      >
                        {event.badge || `RACE 0${index + 1}`}
                      </span>
                    </div>

                    <div className="flex flex-col gap-[5.5px] p-[14px]">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display truncate text-[18px] font-semibold leading-[24px] text-black">
                          {event.event_name}
                        </h3>
                        <span className="font-display shrink-0 rounded-[2px] bg-[#ffdad5]/30 px-[6px] py-[2px] text-[10px] font-bold uppercase leading-[14px] tracking-[0.5px] text-[#b4271f]">
                          {formatDateLabel(event)}
                        </span>
                      </div>

                      <div className="flex items-center gap-[4px]">
                        <img
                          src={pinIcon}
                          alt=""
                          className="h-[11.667px] w-[9.333px] shrink-0"
                        />
                        <p className="truncate text-[12px] leading-[16px] tracking-[0.12px] text-[#46464b]">
                          {event.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-[4px] flex items-center justify-between border-t border-[#e4e2de]/60 px-[14px] pb-[14px] pt-[8px]">
                    <div>
                      <span className="font-display block text-[10px] font-bold uppercase leading-[10px] tracking-[1.2px] text-[#46464b]">
                        STARTING
                      </span>
                      <span className="font-display block text-[18px] font-semibold leading-[24px] text-black">
                        From ${Number(event.starting_price).toFixed(0)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEventModal(event)}
                      className="font-display cursor-pointer rounded-[4px] border border-[#e4e2de] bg-white px-[13px] py-[7px] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-black transition hover:border-black hover:bg-[#fbf9f5]"
                    >
                      VIEW DETAILS
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Trackside Gallery Section */}
        <section id="gallery" className="py-[24px]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4e2de] pb-[9px]">
            <div className="font-display flex items-baseline gap-[12px] uppercase">
              <h2 className="text-[18px] font-semibold leading-[24px] tracking-[-0.45px] text-black">
                PADDOCK GALLERY
              </h2>
              <span className="text-[10px] font-bold leading-[14px] tracking-[0.5px] text-[#46464b]">
                ATMOSPHERE &amp; TRACKSIDE MOMENTS
              </span>
            </div>
            <Link
              to="/merchandise"
              className="font-display text-[12px] font-semibold uppercase tracking-[0.6px] text-[#b4271f] hover:underline"
            >
              SHOP PADDOCK GEAR →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_SHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-[4px] border border-[#e4e2de] bg-white"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f0eeea]">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width="600"
                    height="375"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="font-display absolute bottom-2 left-2 rounded-[2px] bg-black/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.8px] text-white">
                    {shot.tag}
                  </span>
                </div>
                <figcaption className="font-display px-3.5 py-2.5 text-[13px] font-semibold text-[#17181c]">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Bottom Accent Status Ticker */}
        <div className="mt-[8px] flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e2de] pt-[9px]">
          <div className="font-display flex flex-wrap items-center gap-[12px] text-[11px] font-semibold uppercase leading-[20px] tracking-[1.1px] text-[#46464b]">
            <div className="flex items-center gap-[6px]">
              <span className="size-[6px] rounded-full bg-[#b4271f]" />
              <span>OFFICIAL RACING TICKETING &amp; DIGITAL GIFTS</span>
            </div>
            <span className="text-[#e4e2de]">•</span>
            <span>SWISS EDITORIAL SYSTEM VER. 2.0</span>
          </div>

          <div className="font-display flex flex-wrap items-center gap-[16px] text-[11px] font-semibold uppercase leading-[20px] tracking-[1.1px] text-[#46464b]">
            <span>SYNCHRONIZED WITH TRACK PADDOCK</span>
            <span>RESPONSIVE VIEWPORT READY</span>
          </div>
        </div>
      </main>

      <SiteFooter />

      {/* Event Details Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="w-full max-w-lg rounded-[4px] border border-[#e4e2dd] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e4e2de] pb-4">
              <div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[1.4px] text-[#b4271f]">
                  {selectedEvent.badge || "RACE EVENT"} ·{" "}
                  {formatDateLabel(selectedEvent)}
                </span>
                <h3 className="font-display mt-1 text-[24px] font-bold text-[#17181c]">
                  {selectedEvent.event_name}
                </h3>
                <p className="mt-1 text-[13px] text-[#46464b]">
                  {selectedEvent.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="font-display cursor-pointer rounded-[4px] border border-[#e4e2de] px-2.5 py-1 text-[12px] font-bold text-[#46464b] hover:text-black"
              >
                CLOSE
              </button>
            </div>

            <p className="mt-4 text-[14px] leading-[22px] text-[#46464b]">
              {selectedEvent.description ||
                "Live race-watching hospitality experience with paddock access and instant digital gifting options."}
            </p>

            <div className="mt-5 flex items-center justify-between rounded-[4px] bg-[#fbf9f5] p-4">
              <div>
                <span className="font-display block text-[10px] font-bold uppercase tracking-[1.2px] text-[#626168]">
                  STARTING PASS
                </span>
                <span className="font-display text-[22px] font-bold text-[#17181c]">
                  ${Number(selectedEvent.starting_price).toFixed(2)}
                </span>
              </div>

              {user ? (
                <button
                  type="button"
                  disabled={bookingLoading}
                  onClick={() => handleQuickBook(selectedEvent)}
                  className="font-display cursor-pointer rounded-[4px] bg-[#b3261e] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[1px] text-white transition hover:bg-[#961f18] disabled:opacity-60"
                >
                  {bookingLoading ? "BOOKING..." : "BOOK PASS"}
                </button>
              ) : (
                <Link
                  to="/login"
                  className="font-display rounded-[4px] bg-[#b3261e] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[1px] text-white transition hover:bg-[#961f18]"
                >
                  LOG IN TO BOOK
                </Link>
              )}
            </div>

            {bookingMessage && (
              <p className="mt-3 rounded-[4px] border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] text-emerald-800">
                {bookingMessage}
              </p>
            )}
            {bookingError && (
              <p className="mt-3 rounded-[4px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-[#b3261e]">
                {bookingError}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
