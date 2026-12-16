import { apiRequest } from "./client.js";

export function getEvents(search = "") {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return apiRequest(`/api/events${query}`);
}

export function createEvent(data) {
  return apiRequest("/api/events", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateEvent(id, data) {
  return apiRequest(`/api/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteEvent(id) {
  return apiRequest(`/api/events/${id}`, {
    method: "DELETE",
  });
}
