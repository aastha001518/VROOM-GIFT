import { useState } from "react";
import { uploadUrl } from "../../utils/urls.js";

const sizes = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-12 w-12 text-[14px]",
  lg: "h-28 w-28 text-[32px]",
};

export default function Avatar({ user, size = "md" }) {
  const [failedPath, setFailedPath] = useState(null);
  const showImage = Boolean(user?.avatar_path) && failedPath !== user.avatar_path;

  const initials = (user?.name || "VG")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (showImage) {
    return (
      <img
        src={uploadUrl(user.avatar_path)}
        alt={`${user.name} profile picture`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedPath(user.avatar_path)}
        className={`shrink-0 rounded-full border border-[#e4e2dd] object-cover ${sizes[size]}`}
      />
    );
  }

  return (
    <div
      aria-label={`${user?.name || "User"} profile picture`}
      className={`font-display flex shrink-0 items-center justify-center rounded-full border border-[#e4e2dd] bg-[#17181c] font-bold text-[#fbf9f5] ${sizes[size]}`}
    >
      {initials}
    </div>
  );
}
