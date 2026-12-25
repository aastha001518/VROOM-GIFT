import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";
import Alert from "../ui/Alert.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { removeAvatar, uploadAvatar } from "../../api/profile.js";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

export default function AvatarUploader() {
  const { user, isAdmin, updateUser } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function clearFile() {
    setFile(null);
    setPreview("");
  }

  function handleChoose(e) {
    const chosen = e.target.files[0];
    setError("");
    setNotice("");
    if (!chosen) {
      clearFile();
      return;
    }
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      clearFile();
      setError("Choose a JPG, PNG or WebP image");
      return;
    }
    if (chosen.size > MAX_SIZE) {
      clearFile();
      setError("The image must be smaller than 2 MB");
      return;
    }
    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleUpload() {
    setBusy(true);
    setError("");
    try {
      const form = new FormData();
      form.append("avatar", file);
      const data = await uploadAvatar(form);
      updateUser(data.user);
      clearFile();
      setInputKey((k) => k + 1);
      setNotice("Profile picture updated");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await removeAvatar();
      updateUser(data.user);
      setNotice("Profile picture removed");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Alert type="success">{notice}</Alert>
      <Alert>{error}</Alert>

      {!isAdmin && !user?.avatar_path && (
        <Alert>
          Profile picture is mandatory for member accounts. Please upload an image.
        </Alert>
      )}

      <div className="flex flex-col items-center gap-4 sm:flex-row">
        {preview ? (
          <img
            src={preview}
            alt="Preview of the chosen picture"
            className="h-28 w-28 shrink-0 rounded-full object-cover ring-2 ring-[#b3261e]"
          />
        ) : (
          <Avatar user={user} size="lg" />
        )}

        <div className="w-full">
          <input
            key={inputKey}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChoose}
            aria-label="Choose a profile picture"
            className="w-full text-sm text-[#46464b] file:mr-4 file:min-h-10 file:cursor-pointer file:rounded-[4px] file:border-0 file:bg-[#17181c] file:px-4 file:text-[12px] file:font-bold file:uppercase file:tracking-[0.8px] file:text-white hover:file:bg-black"
          />
          <p className="mt-2 text-[12px] text-[#626168]">
            {isAdmin
              ? "Optional for admin accounts. JPG, PNG or WebP up to 2 MB."
              : "Mandatory for member accounts. JPG, PNG or WebP up to 2 MB."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={handleUpload} disabled={!file || busy}>
          {busy ? "Working..." : "Upload picture"}
        </Button>

        {isAdmin && user?.avatar_path && (
          <Button variant="outline" onClick={handleRemove} disabled={busy}>
            Remove picture
          </Button>
        )}
      </div>
    </div>
  );
}
