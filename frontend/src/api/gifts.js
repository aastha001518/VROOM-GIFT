import { apiRequest } from "./client.js";

export function getMyGifts() {
  return apiRequest("/api/gifts");
}

export function createGift(data) {
  return apiRequest("/api/gifts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateGift(id, data) {
  return apiRequest(`/api/gifts/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteGift(id) {
  return apiRequest(`/api/gifts/${id}`, {
    method: "DELETE",
  });
}

export function redeemGift(giftCode) {
  return apiRequest("/api/gifts/redeem", {
    method: "POST",
    body: JSON.stringify({ gift_code: giftCode }),
  });
}
