import { apiRequest } from "./client.js";

export function getMerchandise(category = "") {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  return apiRequest(`/api/merchandise${query}`);
}

export function createMerchandise(data) {
  return apiRequest("/api/merchandise", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateMerchandise(id, data) {
  return apiRequest(`/api/merchandise/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteMerchandise(id) {
  return apiRequest(`/api/merchandise/${id}`, {
    method: "DELETE",
  });
}

export function uploadMerchImage(id, formData) {
  return apiRequest(`/api/merchandise/${id}/image`, {
    method: "PUT",
    body: formData,
  });
}
