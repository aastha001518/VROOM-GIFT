import pool from "../config/db.js";

export async function createBookingsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
      seating_tier VARCHAR(80) NOT NULL DEFAULT 'Grandstand Standard',
      food_addons JSONB NOT NULL DEFAULT '[]'::jsonb,
      merch_addons JSONB NOT NULL DEFAULT '[]'::jsonb,
      quantity INTEGER NOT NULL DEFAULT 1,
      total_price NUMERIC(10, 2) NOT NULL,
      status VARCHAR(30) NOT NULL DEFAULT 'confirmed'
        CHECK (status IN ('confirmed', 'cancelled')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function getBookingsByUser(userId) {
  const result = await pool.query(
    `SELECT b.*, e.event_name, e.event_date, e.location, e.date_label, e.starting_price
     FROM bookings b
     JOIN events e ON e.id = b.event_id
     WHERE b.user_id = $1
     ORDER BY b.created_at DESC`,
    [userId]
  );
  return result.rows;
}

export async function getBookingById(id, userId) {
  const result = await pool.query(
    `SELECT b.*, e.event_name, e.event_date, e.location, e.date_label, e.starting_price
     FROM bookings b
     JOIN events e ON e.id = b.event_id
     WHERE b.id = $1 AND b.user_id = $2`,
    [id, userId]
  );
  return result.rows[0];
}

export async function createBooking({
  user_id,
  event_id,
  seating_tier = "Grandstand Standard",
  food_addons = [],
  merch_addons = [],
  quantity = 1,
  total_price,
}) {
  const result = await pool.query(
    `INSERT INTO bookings (
      user_id, event_id, seating_tier, food_addons, merch_addons, quantity, total_price
    ) VALUES ($1, $2, $3, $4::jsonb, $5::jsonb, $6, $7)
    RETURNING *`,
    [
      user_id,
      event_id,
      seating_tier,
      JSON.stringify(food_addons),
      JSON.stringify(merch_addons),
      Number(quantity),
      Number(total_price),
    ]
  );
  return getBookingById(result.rows[0].id, user_id);
}

export async function updateBooking(
  id,
  userId,
  { seating_tier, food_addons, merch_addons, quantity, total_price }
) {
  const result = await pool.query(
    `UPDATE bookings
     SET seating_tier = $3,
         food_addons = $4::jsonb,
         merch_addons = $5::jsonb,
         quantity = $6,
         total_price = $7
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [
      id,
      userId,
      seating_tier,
      JSON.stringify(food_addons),
      JSON.stringify(merch_addons),
      Number(quantity),
      Number(total_price),
    ]
  );
  if (!result.rows[0]) return null;
  return getBookingById(id, userId);
}

export async function cancelBooking(id, userId) {
  const result = await pool.query(
    `UPDATE bookings
     SET status = 'cancelled'
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [id, userId]
  );
  if (!result.rows[0]) return null;
  return getBookingById(id, userId);
}

export async function deleteBooking(id, userId) {
  const result = await pool.query(
    "DELETE FROM bookings WHERE id = $1 AND user_id = $2 RETURNING *",
    [id, userId]
  );
  return result.rows[0];
}
