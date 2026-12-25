import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import EventCard from "../components/events/EventCard.jsx";
import EventForm from "../components/events/EventForm.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import { useAuth } from "../hooks/useAuth.js";
import {
  createEvent,
  deleteEvent,
  eventGuideUrl,
  getEvents,
  updateEvent,
} from "../api/events.js";
import { apiRequest } from "../api/client.js";

export default function EventsPage() {
  const { user, isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    getEvents(debouncedSearch.trim())
      .then((data) => {
        if (ignore) return;
        setEvents(data.events ?? []);
        setError("");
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
  }, [debouncedSearch]);

  function replaceEvent(updated) {
    setEvents(events.map((ev) => (ev.id === updated.id ? updated : ev)));
  }

  function openForm(eventItem = {}) {
    setNotice("");
    setEditing(eventItem);
  }

  async function handleCreate(data) {
    const res = await createEvent(data);
    setEvents([...events, res.event]);
    setEditing(null);
    setNotice("Event added");
  }

  async function handleUpdate(data) {
    const res = await updateEvent(editing.id, data);
    replaceEvent(res.event);
    setEditing(null);
    setNotice("Event updated");
  }

  async function handleDelete(eventItem) {
    setNotice("");
    try {
      await deleteEvent(eventItem.id);
      setEvents(events.filter((ev) => ev.id !== eventItem.id));
      setNotice("Event deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleQuickBook(eventItem) {
    setBookingMessage("");
    setBookingError("");
    setBookingLoading(true);
    try {
      const data = await apiRequest("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          event_id: eventItem.id,
          seating_tier: "Grandstand Standard",
          quantity: 1,
        }),
      });
      setBookingMessage(
        `Confirmed booking #${data.booking?.id || ""} for ${eventItem.event_name}!`
      );
    } catch (err) {
      setBookingError(err.message || "Unable to complete booking.");
    } finally {
      setBookingLoading(false);
    }
  }

  const isEditingExisting = editing && editing.id;

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-4 border-b border-[#e4e2de] pb-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="font-display text-[30px] font-bold uppercase tracking-[-0.8px] text-[#17181c] sm:text-[36px]">
              UPCOMING EVENTS
            </h1>
            <span className="font-display text-[11px] font-bold uppercase tracking-[1px] text-[#b3261e]">
              SEASON 2026 // PADDOCK PASS
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="w-full sm:w-[260px]">
              <Input
                id="search-events"
                type="search"
                placeholder="Search events..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {isAdmin && (
              <Button className="h-[46px]" onClick={() => openForm()}>
                Add event
              </Button>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          {isAdmin && editing && (
            <EventForm
              key={editing.id ?? "new"}
              initial={isEditingExisting ? editing : null}
              title={isEditingExisting ? "Edit event" : "Add an event"}
              submitLabel={isEditingExisting ? "Save changes" : "Add event"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}
        </div>

        <div className="mt-6 flex-1">
          {loading && <p className="text-[#626168]">Loading events...</p>}
          {!loading && events.length === 0 && (
            <p className="text-[#626168]">No events found.</p>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {events.map((eventItem) => (
              <EventCard
                key={eventItem.id}
                event={eventItem}
                canManage={isAdmin}
                canOpenGuide={Boolean(user)}
                onEdit={openForm}
                onDelete={handleDelete}
                onGuideChange={replaceEvent}
                onViewDetails={(ev) => {
                  setSelectedEvent(ev);
                  setBookingMessage("");
                  setBookingError("");
                }}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e2de] pt-4 text-[11px] font-semibold uppercase tracking-[1px] text-[#46464b]">
          <div className="font-display flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-[#b3261e]" />
            <span>{events.length} EVENTS CONFIRMED</span>
            <span className="text-[#626168]">TELEMETRY GRID SYNC: OK</span>
          </div>
          <span className="font-display text-[#626168]">
            OFFICIAL GRAND PRIX PARTNER CIRCUIT SERIES // 2026
          </span>
        </div>
      </main>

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
                  {selectedEvent.badge || "RACE EVENT"}
                </span>
                <h3 className="font-display mt-1 text-[24px] font-bold text-[#17181c]">
                  {selectedEvent.event_name}
                </h3>
                <p className="mt-1 text-[13px] text-[#46464b]">
                  {selectedEvent.location}
                </p>
              </div>
              <Button variant="outline" onClick={() => setSelectedEvent(null)}>
                Close
              </Button>
            </div>

            <p className="mt-4 text-[14px] leading-[22px] text-[#46464b]">
              {selectedEvent.description ||
                "Live race-watching hospitality experience with paddock access and instant digital gifting options."}
            </p>

            {selectedEvent.has_guide && user && (
              <div className="mt-4">
                <Button
                  as="a"
                  href={eventGuideUrl(selectedEvent.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  Open Race Guide PDF
                </Button>
              </div>
            )}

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
                <Button
                  disabled={bookingLoading}
                  onClick={() => handleQuickBook(selectedEvent)}
                >
                  {bookingLoading ? "Booking..." : "Book Pass"}
                </Button>
              ) : (
                <Button as={Link} to="/login">
                  Log in to book
                </Button>
              )}
            </div>

            {bookingMessage && (
              <div className="mt-3">
                <Alert type="success">{bookingMessage}</Alert>
              </div>
            )}
            {bookingError && (
              <div className="mt-3">
                <Alert>{bookingError}</Alert>
              </div>
            )}
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
