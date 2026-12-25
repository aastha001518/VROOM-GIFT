const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password, agreeToTerms } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (agreeToTerms === false || agreeToTerms === "false") {
    return "You must agree to the Terms and Privacy Policy";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  return null;
}

export function validateEvent(body) {
  const { event_name, event_date, location, starting_price } = body ?? {};
  if (!event_name || typeof event_name !== "string" || !event_name.trim()) {
    return "event_name is required";
  }
  if (!event_date) {
    return "event_date is required (YYYY-MM-DD)";
  }
  if (!location || typeof location !== "string" || !location.trim()) {
    return "location is required";
  }
  if (
    starting_price === undefined ||
    Number.isNaN(Number(starting_price)) ||
    Number(starting_price) < 0
  ) {
    return "Valid starting_price is required";
  }
  return null;
}

export function validateMerchandise(body) {
  const { name, price, stock } = body ?? {};
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return "Merchandise name must be at least 2 characters";
  }
  if (
    price === undefined ||
    price === "" ||
    Number.isNaN(Number(price)) ||
    Number(price) < 0
  ) {
    return "Valid non-negative price is required";
  }
  if (
    stock !== undefined &&
    (Number.isNaN(Number(stock)) || Number(stock) < 0)
  ) {
    return "Stock must be 0 or greater";
  }
  return null;
}

export function validateBooking(body) {
  const { event_id, seating_tier, quantity } = body ?? {};
  if (!event_id || Number.isNaN(Number(event_id))) {
    return "Valid event_id is required";
  }
  if (seating_tier && typeof seating_tier !== "string") {
    return "seating_tier must be a string";
  }
  if (
    quantity !== undefined &&
    (!Number.isInteger(Number(quantity)) || Number(quantity) < 1)
  ) {
    return "quantity must be a whole number of at least 1";
  }
  return null;
}

export function validateGift(body) {
  const { recipient_name, recipient_email, gift_type, amount } = body ?? {};
  if (!recipient_name || typeof recipient_name !== "string" || !recipient_name.trim()) {
    return "recipient_name is required";
  }
  if (
    !recipient_email ||
    typeof recipient_email !== "string" ||
    !EMAIL_REGEX.test(recipient_email.trim())
  ) {
    return "Valid recipient_email is required";
  }
  const allowedTypes = ["event_pass", "merch_bundle", "paddock_credit"];
  if (gift_type && !allowedTypes.includes(gift_type)) {
    return `gift_type must be one of: ${allowedTypes.join(", ")}`;
  }
  if (amount === undefined || Number.isNaN(Number(amount)) || Number(amount) <= 0) {
    return "Valid positive amount is required";
  }
  return null;
}
