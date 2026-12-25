import pool from "../config/db.js";

const PUBLIC_COLUMNS =
  "id, name, email, role, membership_tier, avatar_path, created_at";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'member'
        CHECK (role IN ('admin', 'member')),
      membership_tier VARCHAR(40) NOT NULL DEFAULT 'none',
      avatar_path TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT"
  );
}

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function upsertAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE SET role = 'admin'`,
    [name, email, passwordHash]
  );
}

export async function findAllUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id`
  );
  return result.rows;
}

export async function updateRole(id, role) {
  const result = await pool.query(
    `UPDATE users SET role = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [role, id]
  );
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function createUser(name, email, passwordHash, avatarPath = null) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, avatar_path)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, avatarPath]
  );
  return result.rows[0];
}

export async function setAvatar(id, avatarPath) {
  const result = await pool.query(
    `UPDATE users SET avatar_path = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [avatarPath, id]
  );
  return result.rows[0];
}

export async function updateUserMembership(userId, tierSlug) {
  const result = await pool.query(
    `UPDATE users
     SET membership_tier = $2
     WHERE id = $1
     RETURNING ${PUBLIC_COLUMNS}`,
    [userId, tierSlug]
  );
  return result.rows[0];
}
