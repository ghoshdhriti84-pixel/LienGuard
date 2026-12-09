const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(
  path.join(__dirname, "lienGuard.db")
);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    status TEXT DEFAULT 'Pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

function addColumn(column, definition) {
  const exists = db.prepare("PRAGMA table_info(records)").all()
    .some((columnInfo) => columnInfo.name === column);

  if (!exists) {
    db.exec(`ALTER TABLE records ADD COLUMN ${column} ${definition}`);
  }
}

// Additive migrations preserve the original title/status schema and existing rows.
addColumn("utr", "TEXT");
addColumn("invoice_id", "TEXT DEFAULT ''");
addColumn("buyer", "TEXT");
addColumn("payer", "TEXT");
addColumn("amount", "REAL");
addColumn("transaction_date", "TEXT");
addColumn("delivery_status", "TEXT");
addColumn("delivery_evidence", "TEXT DEFAULT ''");
addColumn("fingerprint", "TEXT");
addColumn("last_verification", "TEXT");
addColumn("demo", "INTEGER DEFAULT 0");

console.log("LienGuard database is ready!");

module.exports = db;