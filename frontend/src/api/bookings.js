import { apiRequest } from "./client.js";

export function getMyBookings() {
  return apiRequest("/api/bookings");
}

export function createBooking(data) {
  return apiRequest("/api/bookings", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateBooking(id, data) {
  return apiRequest(`/api/bookings/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function cancelBooking(id) {
  return apiRequest(`/api/bookings/${id}/cancel`, {
    method: "PATCH",
  });
}

export function deleteBooking(id) {
  return apiRequest(`/api/bookings/${id}`, {
    method: "DELETE",
  });
}
