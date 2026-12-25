import { apiRequest } from "./client.js";

export function uploadAvatar(formData) {
  return apiRequest("/api/profile/avatar", {
    method: "PUT",
    body: formData,
  });
}

export function removeAvatar() {
  return apiRequest("/api/profile/avatar", {
    method: "DELETE",
  });
}
