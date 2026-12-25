import crypto from "node:crypto";
import pool from "../config/db.js";

export async function createGiftsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS gifts (
      id SERIAL PRIMARY KEY,
      sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      recipient_name VARCHAR(120) NOT NULL,
      recipient_email VARCHAR(255) NOT NULL,
      gift_type VARCHAR(50) NOT NULL DEFAULT 'event_pass'
        CHECK (gift_type IN ('event_pass', 'merch_bundle', 'paddock_credit')),
      event_id INTEGER REFERENCES events(id) ON DELETE SET NULL,
      amount NUMERIC(10, 2) NOT NULL,
      message TEXT,
      delivery_date DATE,
      gift_code VARCHAR(32) UNIQUE NOT NULL,
      status VARCHAR(30) NOT NULL DEFAULT 'sent'
        CHECK (status IN ('sent', 'redeemed')),
      redeemed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      redeemed_at TIMESTAMP,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

function generateGiftCode() {
  const part1 = crypto.randomBytes(2).toString("hex").toUpperCase();
  const part2 = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `VROOM-${part1}-${part2}`;
}

export async function getGiftsForUser(userId, email) {
  const result = await pool.query(
    `SELECT g.*, e.event_name
     FROM gifts g
     LEFT JOIN events e ON e.id = g.event_id
     WHERE g.sender_id = $1 OR LOWER(g.recipient_email) = LOWER($2)
     ORDER BY g.created_at DESC`,
    [userId, email]
  );
  return result.rows;
}

export async function getGiftByIdForSender(id, senderId) {
  const result = await pool.query(
    "SELECT * FROM gifts WHERE id = $1 AND sender_id = $2",
    [id, senderId]
  );
  return result.rows[0];
}

export async function createGift({
  sender_id,
  recipient_name,
  recipient_email,
  gift_type = "event_pass",
  event_id = null,
  amount,
  message = "",
  delivery_date = null,
}) {
  const gift_code = generateGiftCode();
  const result = await pool.query(
    `INSERT INTO gifts (
      sender_id, recipient_name, recipient_email, gift_type,
      event_id, amount, message, delivery_date, gift_code
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
    RETURNING *`,
    [
      sender_id,
      recipient_name.trim(),
      recipient_email.trim().toLowerCase(),
      gift_type,
      event_id || null,
      Number(amount),
      message,
      delivery_date,
      gift_code,
    ]
  );
  return result.rows[0];
}

export async function updateGift(id, senderId, { recipient_name, message, amount }) {
  const result = await pool.query(
    `UPDATE gifts
     SET recipient_name = $3,
         message = $4,
         amount = $5
     WHERE id = $1 AND sender_id = $2 AND status = 'sent'
     RETURNING *`,
    [id, senderId, recipient_name.trim(), message ?? "", Number(amount)]
  );
  return result.rows[0];
}

export async function deleteGift(id, senderId) {
  const result = await pool.query(
    "DELETE FROM gifts WHERE id = $1 AND sender_id = $2 AND status = 'sent' RETURNING *",
    [id, senderId]
  );
  return result.rows[0];
}

export async function redeemGift(giftCode, userId) {
  const result = await pool.query(
    `UPDATE gifts
     SET status = 'redeemed',
         redeemed_by = $2,
         redeemed_at = NOW()
     WHERE UPPER(gift_code) = UPPER($1) AND status = 'sent'
     RETURNING *`,
    [giftCode.trim(), userId]
  );
  return result.rows[0];
}
