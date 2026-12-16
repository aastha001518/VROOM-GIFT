import { useState } from "react";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import Input from "../ui/Input.jsx";
import { validateEvent } from "../../utils/validators.js";

function toDateInputValue(value) {
  if (!value) return "";
  return String(value).slice(0, 10);
}

export default function EventForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    event_name: initial?.event_name ?? "",
    event_date: toDateInputValue(initial?.event_date),
    location: initial?.location ?? "",
    starting_price: initial?.starting_price ?? "",
    badge: initial?.badge ?? "STAGE 01",
    date_label: initial?.date_label ?? "",
    image_key: initial?.image_key ?? "velocity-grand-prix",
    description: initial?.description ?? "",
    is_featured: Boolean(initial?.is_featured),
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateEvent(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        event_name: form.event_name.trim(),
        location: form.location.trim(),
        starting_price: Number(form.starting_price),
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mb-6 rounded-[4px] border border-[#e4e2dd] bg-white p-6">
      <h2 className="font-display text-[18px] font-bold uppercase tracking-[-0.2px] text-[#17181c]">
        {title}
      </h2>

      <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-4">
        <Alert>{serverError}</Alert>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="event-name"
            name="event_name"
            label="Event Name"
            placeholder="e.g. Horizon Speed Festival"
            value={form.event_name}
            onChange={handleChange}
            error={errors.event_name}
          />
          <Input
            id="event-date"
            name="event_date"
            type="date"
            label="Event Date"
            value={form.event_date}
            onChange={handleChange}
            error={errors.event_date}
          />
          <Input
            id="event-location"
            name="location"
            label="Location"
            placeholder="e.g. Harbor Arena, Northport"
            value={form.location}
            onChange={handleChange}
            error={errors.location}
          />
          <Input
            id="event-price"
            name="starting_price"
            type="number"
            min="0"
            step="0.01"
            label="Starting Price ($)"
            placeholder="e.g. 120"
            value={form.starting_price}
            onChange={handleChange}
            error={errors.starting_price}
          />
          <Input
            id="event-badge"
            name="badge"
            label="Badge"
            placeholder="e.g. LIVE EVENT"
            value={form.badge}
            onChange={handleChange}
          />
          <Input
            id="event-date-label"
            name="date_label"
            label="Date Label (Optional)"
            placeholder="e.g. DEC 18"
            value={form.date_label}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="event-image-key"
              className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
            >
              Artwork Preset
            </label>
            <select
              id="event-image-key"
              name="image_key"
              value={form.image_key}
              onChange={handleChange}
              className="font-display h-[46px] w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-3.5 text-[14px] text-[#17181c] outline-none focus:border-[#17181c]"
            >
              <option value="velocity-grand-prix">Velocity Grand Prix</option>
              <option value="apex-night-race">Apex Night Race</option>
              <option value="thunder-circuit">Thunder Circuit</option>
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-2 self-end pb-3">
            <input
              type="checkbox"
              name="is_featured"
              checked={form.is_featured}
              onChange={handleChange}
              className="size-4 accent-[#b3261e]"
            />
            <span className="font-display text-[13px] font-medium text-[#17181c]">
              Show in Homepage Featured Events
            </span>
          </label>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="event-description"
            className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
          >
            Description
          </label>
          <textarea
            id="event-description"
            name="description"
            rows={2}
            placeholder="Brief race-watching hospitality overview..."
            value={form.description}
            onChange={handleChange}
            className="font-display w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] p-3 text-[14px] text-[#17181c] outline-none placeholder:text-[#626168] focus:border-[#17181c]"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
