import pool from "../config/db.js";

export async function createEventsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS events (
      id SERIAL PRIMARY KEY,
      event_name VARCHAR(150) NOT NULL,
      event_date DATE NOT NULL,
      event_time TIME,
      location VARCHAR(150) NOT NULL,
      starting_price NUMERIC(10, 2) NOT NULL
    )
  `);

  // Ensure extended Vroom & Gift fields exist even if table was created earlier
  await pool.query(`
    ALTER TABLE events
      ADD COLUMN IF NOT EXISTS badge VARCHAR(60) NOT NULL DEFAULT 'RACE EVENT',
      ADD COLUMN IF NOT EXISTS date_label VARCHAR(40),
      ADD COLUMN IF NOT EXISTS category VARCHAR(60) NOT NULL DEFAULT 'Grand Prix',
      ADD COLUMN IF NOT EXISTS description TEXT,
      ADD COLUMN IF NOT EXISTS image_key VARCHAR(100),
      ADD COLUMN IF NOT EXISTS is_featured BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS total_seats INTEGER NOT NULL DEFAULT 120,
      ADD COLUMN IF NOT EXISTS available_seats INTEGER NOT NULL DEFAULT 120,
      ADD COLUMN IF NOT EXISTS guide_path TEXT,
      ADD COLUMN IF NOT EXISTS created_at TIMESTAMP NOT NULL DEFAULT NOW()
  `);
}

export async function seedEvents() {
  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM events");
  if (rows[0].count > 0) return;

  const initialEvents = [
    {
      event_name: "Velocity Grand Prix",
      event_date: "2026-10-18",
      event_time: "14:00:00",
      location: "Grand Valley Circuit, Bay Area",
      starting_price: 120.0,
      badge: "RACE 01",
      date_label: "OCT 18–20",
      category: "Formula Watch Party",
      description:
        "Three-day paddock viewing pass with live telemetry screens, trackside lounge, and collector pass.",
      image_key: "velocity-grand-prix",
      is_featured: true,
      total_seats: 150,
      available_seats: 112,
    },
    {
      event_name: "Apex Night Race",
      event_date: "2026-11-02",
      event_time: "20:00:00",
      location: "Marina Bay Street Course",
      starting_price: 165.0,
      badge: "NIGHT CIRCUIT",
      date_label: "NOV 02",
      category: "Night Circuit",
      description:
        "Floodlit street circuit watch party featuring live pit-wall commentary and VIP hospitality.",
      image_key: "apex-night-race",
      is_featured: true,
      total_seats: 120,
      available_seats: 84,
    },
    {
      event_name: "Thunder Circuit",
      event_date: "2026-11-24",
      event_time: "15:30:00",
      location: "Silverstone Highlands Arena",
      starting_price: 95.0,
      badge: "SPRINT DUAL",
      date_label: "NOV 24",
      category: "Sprint Dual",
      description:
        "High-speed sprint race screening with simulator bays, food pairings, and digital gift perks.",
      image_key: "thunder-circuit",
      is_featured: true,
      total_seats: 180,
      available_seats: 140,
    },
    {
      event_name: "Monza Heritage Classic",
      event_date: "2026-12-06",
      event_time: "13:00:00",
      location: "Autodromo Viewing Hall, Downtown",
      starting_price: 110.0,
      badge: "HERITAGE",
      date_label: "DEC 06",
      category: "Classic Series",
      description:
        "End-of-season classic race gathering with memorabilia showcase and paddock trivia.",
      image_key: "velocity-grand-prix",
      is_featured: false,
      total_seats: 100,
      available_seats: 78,
    },
  ];

  for (const ev of initialEvents) {
    await pool.query(
      `INSERT INTO events (
        event_name, event_date, event_time, location, starting_price,
        badge, date_label, category, description, image_key,
        is_featured, total_seats, available_seats
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [
        ev.event_name,
        ev.event_date,
        ev.event_time,
        ev.location,
        ev.starting_price,
        ev.badge,
        ev.date_label,
        ev.category,
        ev.description,
        ev.image_key,
        ev.is_featured,
        ev.total_seats,
        ev.available_seats,
      ]
    );
  }
}

export async function getEvents({ featured, search } = {}) {
  const conditions = [];
  const params = [];

  if (featured === "true" || featured === true) {
    params.push(true);
    conditions.push(`is_featured = $${params.length}`);
  }

  if (search && typeof search === "string" && search.trim()) {
    params.push(`%${search.trim()}%`);
    conditions.push(
      `(event_name ILIKE $${params.length} OR location ILIKE $${params.length} OR category ILIKE $${params.length})`
    );
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT * FROM events ${whereClause} ORDER BY event_date ASC, id ASC`,
    params
  );
  return result.rows;
}

export async function getEventById(id) {
  const result = await pool.query("SELECT * FROM events WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createEvent(data) {
  const {
    event_name,
    event_date,
    event_time = null,
    location,
    starting_price,
    badge = "RACE EVENT",
    date_label = null,
    category = "Grand Prix",
    description = null,
    image_key = "velocity-grand-prix",
    is_featured = false,
    total_seats = 120,
    available_seats = total_seats,
  } = data;

  const result = await pool.query(
    `INSERT INTO events (
      event_name, event_date, event_time, location, starting_price,
      badge, date_label, category, description, image_key,
      is_featured, total_seats, available_seats
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
    RETURNING *`,
    [
      event_name.trim(),
      event_date,
      event_time,
      location.trim(),
      Number(starting_price),
      badge,
      date_label,
      category,
      description,
      image_key,
      Boolean(is_featured),
      Number(total_seats),
      Number(available_seats),
    ]
  );
  return result.rows[0];
}

export async function updateEvent(id, data) {
  const existing = await getEventById(id);
  if (!existing) return null;

  const merged = { ...existing, ...data };
  const result = await pool.query(
    `UPDATE events
     SET event_name = $2,
         event_date = $3,
         event_time = $4,
         location = $5,
         starting_price = $6,
         badge = $7,
         date_label = $8,
         category = $9,
         description = $10,
         image_key = $11,
         is_featured = $12,
         total_seats = $13,
         available_seats = $14
     WHERE id = $1
     RETURNING *`,
    [
      id,
      merged.event_name,
      merged.event_date,
      merged.event_time,
      merged.location,
      Number(merged.starting_price),
      merged.badge,
      merged.date_label,
      merged.category,
      merged.description,
      merged.image_key,
      Boolean(merged.is_featured),
      Number(merged.total_seats),
      Number(merged.available_seats),
    ]
  );
  return result.rows[0];
}

export async function deleteEvent(id) {
  const result = await pool.query(
    "DELETE FROM events WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}

export async function setGuide(id, guidePath) {
  const result = await pool.query(
    "UPDATE events SET guide_path = $1 WHERE id = $2 RETURNING *",
    [guidePath, id]
  );
  return result.rows[0];
}
