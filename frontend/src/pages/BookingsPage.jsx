import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { getEvents } from "../api/events.js";
import {
  cancelBooking,
  createBooking,
  deleteBooking,
  getMyBookings,
  updateBooking,
} from "../api/bookings.js";

const SEATING_TIERS = [
  { name: "Grandstand Standard", surcharge: 0 },
  { name: "Apex Lounge", surcharge: 45 },
  { name: "Paddock VIP", surcharge: 110 },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Create form state
  const [eventId, setEventId] = useState("");
  const [seatingTier, setSeatingTier] = useState("Grandstand Standard");
  const [quantity, setQuantity] = useState(1);
  const [creating, setCreating] = useState(false);

  // Edit inline state
  const [editingId, setEditingId] = useState(null);
  const [editTier, setEditTier] = useState("Grandstand Standard");
  const [editQuantity, setEditQuantity] = useState(1);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    let ignore = false;
    Promise.all([getMyBookings(), getEvents()])
      .then(([bookingsRes, eventsRes]) => {
        if (ignore) return;
        setBookings(bookingsRes.bookings ?? []);
        const evList = eventsRes.events ?? [];
        setEvents(evList);
        if (evList.length > 0) {
          setEventId(String(evList[0].id));
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    setCreating(true);
    try {
      const res = await createBooking({
        event_id: Number(eventId),
        seating_tier: seatingTier,
        quantity: Number(quantity),
      });
      setBookings([res.booking, ...bookings]);
      setNotice("Booking confirmed!");
      setQuantity(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  }

  function startEdit(booking) {
    setEditingId(booking.id);
    setEditTier(booking.seating_tier);
    setEditQuantity(booking.quantity);
    setNotice("");
    setError("");
  }

  async function handleSaveEdit(id) {
    setError("");
    setNotice("");
    try {
      const res = await updateBooking(id, {
        seating_tier: editTier,
        quantity: Number(editQuantity),
      });
      setBookings(bookings.map((b) => (b.id === id ? res.booking : b)));
      setEditingId(null);
      setNotice("Booking updated");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCancel(id) {
    setError("");
    setNotice("");
    try {
      const res = await cancelBooking(id);
      setBookings(bookings.map((b) => (b.id === id ? res.booking : b)));
      setNotice("Booking cancelled");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError("");
    setNotice("");
    try {
      await deleteBooking(id);
      setBookings(bookings.filter((b) => b.id !== id));
      setConfirmDeleteId(null);
      setNotice("Booking deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" cartCount={bookings.length} />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <div className="border-b border-[#e4e2dd] pb-5">
          <p className="font-display text-[11px] font-bold uppercase tracking-[1.65px] text-[#b3261e]">
            MEMBER RESERVATIONS · USER CRUD
          </p>
          <h1 className="font-display mt-2 text-[32px] font-bold tracking-[-1px] text-[#17181c] sm:text-[38px]">
            My Race Bookings
          </h1>
          <p className="mt-1 text-[14px] text-[#626168]">
            Create new pass reservations, update seating tiers or quantities, and
            manage existing bookings.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Create Booking Form */}
          <form
            onSubmit={handleCreate}
            className="flex flex-col gap-4 self-start rounded-[4px] border border-[#e4e2dd] bg-white p-6 lg:col-span-4"
          >
            <h2 className="font-display text-[18px] font-bold uppercase tracking-[-0.2px] text-[#17181c]">
              Book a Race Pass
            </h2>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="booking-event"
                className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
              >
                Select Event
              </label>
              <select
                id="booking-event"
                value={eventId}
                onChange={(e) => setEventId(e.target.value)}
                required
                className="font-display h-[46px] w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-3.5 text-[14px] text-[#17181c] outline-none focus:border-[#17181c]"
              >
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.event_name} (${Number(ev.starting_price).toFixed(0)})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="booking-tier"
                className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
              >
                Seating Tier
              </label>
              <select
                id="booking-tier"
                value={seatingTier}
                onChange={(e) => setSeatingTier(e.target.value)}
                className="font-display h-[46px] w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-3.5 text-[14px] text-[#17181c] outline-none focus:border-[#17181c]"
              >
                {SEATING_TIERS.map((tier) => (
                  <option key={tier.name} value={tier.name}>
                    {tier.name}{" "}
                    {tier.surcharge > 0 ? `(+$${tier.surcharge})` : "(Included)"}
                  </option>
                ))}
              </select>
            </div>

            <Input
              id="booking-qty"
              type="number"
              min="1"
              max="10"
              label="Pass Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />

            <Button type="submit" disabled={creating || events.length === 0}>
              {creating ? "Booking..." : "Confirm Booking"}
            </Button>
          </form>

          {/* Bookings List */}
          <section className="flex flex-col gap-4 lg:col-span-8">
            <Alert type="success">{notice}</Alert>
            <Alert>{error}</Alert>

            {loading && <p className="text-[#626168]">Loading your bookings...</p>}
            {!loading && bookings.length === 0 && (
              <div className="rounded-[4px] border border-[#e4e2dd] bg-white p-8 text-center text-[#626168]">
                No race bookings yet. Use the form on the left to reserve your seat.
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {bookings.map((booking) => {
                const isEditing = editingId === booking.id;
                const isCancelled = booking.status === "cancelled";

                return (
                  <article
                    key={booking.id}
                    className="flex flex-col justify-between rounded-[4px] border border-[#e4e2dd] bg-white p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-display text-[10px] font-bold uppercase tracking-[1px] text-[#626168]">
                            BOOKING #{booking.id}
                          </span>
                          <h3 className="font-display mt-0.5 text-[18px] font-bold text-[#17181c]">
                            {booking.event_name}
                          </h3>
                          <p className="text-[12px] text-[#626168]">
                            {booking.location}
                          </p>
                        </div>
                        <span
                          className={`font-display rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.8px] ${
                            isCancelled
                              ? "bg-[#e4e2dd] text-[#626168]"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      {isEditing ? (
                        <div className="mt-4 flex flex-col gap-3 rounded-[4px] bg-[#fbf9f5] p-3">
                          <select
                            value={editTier}
                            onChange={(e) => setEditTier(e.target.value)}
                            className="font-display h-[40px] rounded-[4px] border border-[#aca8a0] bg-white px-2.5 text-[13px]"
                          >
                            {SEATING_TIERS.map((tier) => (
                              <option key={tier.name} value={tier.name}>
                                {tier.name}
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            value={editQuantity}
                            onChange={(e) => setEditQuantity(e.target.value)}
                            className="font-display h-[40px] rounded-[4px] border border-[#aca8a0] bg-white px-2.5 text-[13px]"
                          />
                          <div className="flex gap-2">
                            <Button onClick={() => handleSaveEdit(booking.id)}>
                              Save
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => setEditingId(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4 flex items-center justify-between border-t border-[#e4e2dd] pt-3 text-[13px]">
                          <div>
                            <p className="font-medium text-[#17181c]">
                              {booking.seating_tier}
                            </p>
                            <p className="text-[12px] text-[#626168]">
                              Qty: {booking.quantity}
                            </p>
                          </div>
                          <span className="font-display text-[20px] font-bold text-[#17181c]">
                            ${Number(booking.total_price).toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#e4e2dd] pt-3">
                      {!isCancelled && !isEditing && (
                        <>
                          <Button
                            variant="outline"
                            onClick={() => startEdit(booking)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => handleCancel(booking.id)}
                          >
                            Cancel
                          </Button>
                        </>
                      )}

                      {confirmDeleteId === booking.id ? (
                        <>
                          <Button
                            variant="danger"
                            onClick={() => handleDelete(booking.id)}
                          >
                            Yes, delete
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Keep
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="ghost"
                          onClick={() => setConfirmDeleteId(booking.id)}
                        >
                          Delete
                        </Button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
