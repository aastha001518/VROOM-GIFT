import { useState } from "react";
import Button from "../ui/Button.jsx";
import GuideUploader from "./GuideUploader.jsx";
import { eventGuideUrl } from "../../api/events.js";
import velocityImg from "../../assets/event-velocity.png";
import apexNightImg from "../../assets/event-apex-night.png";
import thunderImg from "../../assets/event-thunder.png";

const IMAGE_MAP = {
  "velocity-grand-prix": velocityImg,
  "apex-night-race": apexNightImg,
  "thunder-circuit": thunderImg,
};

function formatDate(event) {
  if (event.date_label) return event.date_label;
  if (!event.event_date) return "TBA";
  const d = new Date(event.event_date);
  if (Number.isNaN(d.getTime())) return String(event.event_date);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function EventCard({
  event,
  canManage,
  canOpenGuide,
  onEdit,
  onDelete,
  onViewDetails,
  onGuideChange,
}) {
  const [confirming, setConfirming] = useState(false);
  const cardImg = IMAGE_MAP[event.image_key] || velocityImg;

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#e4e2dd] bg-white">
      <div>
        <div className="relative h-[165px] w-full overflow-hidden border-b border-[#e4e2dd] bg-[#f0eeea]">
          <img
            src={cardImg}
            alt={event.event_name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <span
            className={`font-display absolute left-2.5 top-2.5 rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[1px] ${
              event.badge === "LIVE EVENT" || event.badge === "HIGH DEMAND"
                ? "bg-[#b3261e] text-white"
                : "bg-[#17181c] text-white"
            }`}
          >
            {event.badge || "RACE EVENT"}
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-display flex items-center gap-1.5 font-bold uppercase tracking-[0.6px] text-[#b3261e]">
              <span className="size-1.5 rounded-full bg-[#b3261e]" />
              <span className="truncate">{event.location}</span>
            </span>
            <span className="shrink-0 font-medium text-[#626168]">
              {formatDate(event)}
            </span>
          </div>

          <h2 className="font-display mt-2 truncate text-[17px] font-bold uppercase tracking-[-0.2px] text-[#17181c]">
            {event.event_name}
          </h2>
        </div>
      </div>

      <div className="border-t border-[#e4e2dd] px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-display block text-[10px] font-bold uppercase tracking-[1px] text-[#626168]">
              STARTING AT
            </span>
            <span className="font-display text-[18px] font-bold text-[#17181c]">
              ${Number(event.starting_price).toFixed(0)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {event.has_guide && canOpenGuide && (
              <Button
                as="a"
                href={eventGuideUrl(event.id)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                Guide PDF
              </Button>
            )}
            {onViewDetails && (
              <Button variant="dark" onClick={() => onViewDetails(event)}>
                View details
              </Button>
            )}
          </div>
        </div>

        {canManage && (
          <div className="mt-3 flex flex-col gap-3 border-t border-[#e4e2dd] pt-3">
            {onGuideChange && (
              <GuideUploader event={event} onChange={onGuideChange} />
            )}

            <div className="flex flex-wrap gap-2">
              {confirming ? (
                <>
                  <Button variant="danger" onClick={() => onDelete(event)}>
                    Yes, delete
                  </Button>
                  <Button variant="outline" onClick={() => setConfirming(false)}>
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={() => onEdit(event)}>
                    Edit
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirming(true)}>
                    Delete
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
