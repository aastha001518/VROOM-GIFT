import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import EventCard from "../components/events/EventCard.jsx";
import EventForm from "../components/events/EventForm.jsx";
import {
  createEvent,
  deleteEvent,
  getEvents,
  updateEvent,
} from "../api/events.js";

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    let ignore = false;
    getEvents()
      .then((data) => {
        if (ignore) return;
        setEvents(data.events ?? []);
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

  const isEditingExisting = editing && editing.id;

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="auth" />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-10 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-4 border-b border-[#e4e2dd] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[1.65px] text-[#b3261e]">
              ADMIN AREA · RBAC PROTECTED
            </p>
            <h1 className="font-display mt-2 text-[32px] font-bold tracking-[-1px] text-[#17181c]">
              Manage Race Events &amp; Guides
            </h1>
            <p className="mt-1 text-[14px] text-[#626168]">
              Admin accounts can create, update, delete events, and upload PDF
              race guides.
            </p>
          </div>

          <Button onClick={() => openForm()}>Add event</Button>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          {editing && (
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

        <div className="mt-6">
          {loading && <p className="text-[#626168]">Loading events...</p>}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {events.map((eventItem) => (
              <EventCard
                key={eventItem.id}
                event={eventItem}
                canManage={true}
                canOpenGuide={true}
                onEdit={openForm}
                onDelete={handleDelete}
                onGuideChange={replaceEvent}
              />
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
