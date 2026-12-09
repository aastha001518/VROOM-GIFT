import pool from "../config/db.js";

export async function createMembershipsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS memberships (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(60) UNIQUE NOT NULL,
      name VARCHAR(100) NOT NULL,
      price_monthly NUMERIC(10, 2) NOT NULL,
      badge VARCHAR(60),
      description TEXT,
      perks JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function seedMemberships() {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM memberships"
  );
  if (rows[0].count > 0) return;

  const tiers = [
    {
      slug: "grid_pass",
      name: "Grid Pass",
      price_monthly: 19.0,
      badge: "STARTER TIER",
      description: "Essential access to live watch parties and digital gift perks.",
      perks: [
        "Early access to race watch events",
        "5% off digital gifts",
        "Live telemetry feed overlay",
      ],
    },
    {
      slug: "paddock_club",
      name: "Paddock Club",
      price_monthly: 49.0,
      badge: "MOST POPULAR",
      description: "Priority seating, merchandise drops, and complimentary gift wraps.",
      perks: [
        "Priority trackside lounge seating",
        "15% off merchandise & gifts",
        "1 complimentary friend pass per month",
      ],
    },
    {
      slug: "vip_apex",
      name: "VIP Apex",
      price_monthly: 99.0,
      badge: "ALL ACCESS",
      description: "Full hospitality suite, simulator sessions, and unlimited digital gifting.",
      perks: [
        "Guaranteed VIP suite seating",
        "25% off all events & merch",
        "Unlimited priority digital gift delivery",
      ],
    },
  ];

  for (const tier of tiers) {
    await pool.query(
      `INSERT INTO memberships (slug, name, price_monthly, badge, description, perks)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
      [
        tier.slug,
        tier.name,
        tier.price_monthly,
        tier.badge,
        tier.description,
        JSON.stringify(tier.perks),
      ]
    );
  }
}

export async function getMemberships() {
  const result = await pool.query(
    "SELECT * FROM memberships ORDER BY price_monthly ASC"
  );
  return result.rows;
}

export async function getMembershipBySlug(slug) {
  const result = await pool.query(
    "SELECT * FROM memberships WHERE slug = $1",
    [slug]
  );
  return result.rows[0];
}
