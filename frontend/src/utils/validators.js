export function validateEvent({ event_name, event_date, location, starting_price }) {
  const errors = {};

  if (!event_name || event_name.trim().length < 2) {
    errors.event_name = "Event name must be at least 2 characters";
  }

  if (!event_date) {
    errors.event_date = "Event date is required";
  }

  if (!location || location.trim().length < 2) {
    errors.location = "Location must be at least 2 characters";
  }

  if (
    starting_price === "" ||
    starting_price === null ||
    starting_price === undefined ||
    Number.isNaN(Number(starting_price)) ||
    Number(starting_price) < 0
  ) {
    errors.starting_price = "Enter a valid non-negative price";
  }

  return errors;
}

export function validateMerchandise({ name, price, stock }) {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = "Item name must be at least 2 characters";
  }

  if (
    price === "" ||
    price === null ||
    price === undefined ||
    Number.isNaN(Number(price)) ||
    Number(price) < 0
  ) {
    errors.price = "Enter a valid non-negative price";
  }

  if (
    stock !== "" &&
    stock !== undefined &&
    (Number.isNaN(Number(stock)) || Number(stock) < 0)
  ) {
    errors.stock = "Stock must be 0 or greater";
  }

  return errors;
}
