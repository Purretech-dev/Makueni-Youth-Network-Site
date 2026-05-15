import { randomBytes, scryptSync } from "node:crypto";

const [, , email, password, name = "Administrator"] = process.argv;

if (!email || !password || password.length < 12) {
  console.error("Usage: npm run create-admin -- email@example.com StrongPassword123");
  console.error("Password must be at least 12 characters.");
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, salt, 64).toString("hex");
const passwordHash = `${salt}:${hash}`;
const safeEmail = email.replaceAll("'", "''").toLowerCase();
const safeName = name.replaceAll("'", "''");

console.log(`
INSERT INTO admin_users (email, name, password_hash)
VALUES ('${safeEmail}', '${safeName}', '${passwordHash}')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  password_hash = VALUES(password_hash);
`);
