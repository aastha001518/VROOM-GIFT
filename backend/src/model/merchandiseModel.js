import pool from "../config/db.js";

export async function createMerchandiseTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS merchandise (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      category VARCHAR(80) NOT NULL DEFAULT 'Apparel',
      price NUMERIC(10, 2) NOT NULL,
      badge VARCHAR(40),
      description TEXT,
      stock INTEGER NOT NULL DEFAULT 50,
      image_key VARCHAR(100),
      image_path TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(
    "ALTER TABLE merchandise ADD COLUMN IF NOT EXISTS image_path TEXT"
  );
}

export async function seedMerchandise() {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM merchandise"
  );
  if (rows[0].count > 0) return;

  const items = [
    {
      name: "Vroom Racing Cap",
      category: "Headwear",
      price: 38.0,
      badge: "POPULAR",
      description: "Structured motorsport twill cap with crimson apex stitch.",
      stock: 60,
      image_key: "vroom-cap",
    },
    {
      name: "Vroom T-Shirt",
      category: "Apparel",
      price: 45.0,
      badge: "VERIFIED",
      description: "Heavyweight cotton tee featuring Swiss telemetry print.",
      stock: 80,
      image_key: "vroom-tshirt",
    },
    {
      name: "Racing Hoodie",
      category: "Apparel",
      price: 88.0,
      badge: "NEW DROP",
      description: "Brushed fleece paddock hoodie with contrast seam detailing.",
      stock: 35,
      image_key: "racing-hoodie",
    },
    {
      name: "Vroom Mug",
      category: "Accessories",
      price: 24.0,
      badge: "CERAMIC",
      description: "Matte ceramic mug calibrated for morning race telemetry.",
      stock: 90,
      image_key: "vroom-mug",
    },
    {
      name: "Racing Keychain",
      category: "Accessories",
      price: 18.0,
      badge: "ESSENTIAL",
      description: "Machined anodized aluminum paddock pass keyring.",
      stock: 120,
      image_key: "racing-keychain",
    },
    {
      name: "Vroom Tote Bag",
      category: "Accessories",
      price: 32.0,
      badge: "CANVAS",
      description: "Heavy canvas race-day carryall with interior bottle sleeve.",
      stock: 70,
      image_key: "vroom-tote",
    },
  ];

  for (const item of items) {
    await pool.query(
      `INSERT INTO merchandise (name, category, price, badge, description, stock, image_key)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        item.name,
        item.category,
        item.price,
        item.badge,
        item.description,
        item.stock,
        item.image_key,
      ]
    );
  }
}

export async function getAllMerchandise(category) {
  if (category && category.trim()) {
    const result = await pool.query(
      "SELECT * FROM merchandise WHERE LOWER(category) = LOWER($1) ORDER BY id ASC",
      [category.trim()]
    );
    return result.rows;
  }
  const result = await pool.query("SELECT * FROM merchandise ORDER BY id ASC");
  return result.rows;
}

export async function getMerchandiseById(id) {
  const result = await pool.query("SELECT * FROM merchandise WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
}

export async function createMerchandise({
  name,
  category = "Apparel",
  price,
  badge = "NEW",
  description = null,
  stock = 50,
  image_key = "vroom-cap",
}) {
  const result = await pool.query(
    `INSERT INTO merchandise (name, category, price, badge, description, stock, image_key)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [name.trim(), category, Number(price), badge, description, Number(stock), image_key]
  );
  return result.rows[0];
}

export async function updateMerchandise(id, data) {
  const existing = await getMerchandiseById(id);
  if (!existing) return null;

  const merged = { ...existing, ...data };
  const result = await pool.query(
    `UPDATE merchandise
     SET name = $2,
         category = $3,
         price = $4,
         badge = $5,
         description = $6,
         stock = $7,
         image_key = $8
     WHERE id = $1
     RETURNING *`,
    [
      id,
      String(merged.name).trim(),
      merged.category,
      Number(merged.price),
      merged.badge,
      merged.description,
      Number(merged.stock),
      merged.image_key,
    ]
  );
  return result.rows[0];
}

export async function deleteMerchandise(id) {
  const result = await pool.query(
    "DELETE FROM merchandise WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}

export async function setMerchImage(id, imagePath) {
  const result = await pool.query(
    "UPDATE merchandise SET image_path = $1 WHERE id = $2 RETURNING *",
    [imagePath, id]
  );
  return result.rows[0];
}
