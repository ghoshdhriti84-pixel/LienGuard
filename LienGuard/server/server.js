const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve your existing LienGuard frontend
app.use(express.static(path.join(__dirname, "..")));

// Test the backend
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "LienGuard backend is running"
  });
});

// Get all records from SQLite
app.get("/api/records", (req, res) => {
  try {
    const records = db
      .prepare("SELECT * FROM records ORDER BY id DESC")
      .all()
      .map((record) => ({
        id: record.id,
        utr: record.utr || record.title || "",
        invoiceId: record.invoice_id || "",
        buyer: record.buyer || "",
        payer: record.payer || "",
        amount: Number(record.amount) || 0,
        date: record.transaction_date || "",
        description: record.description || "",
        deliveryStatus: record.delivery_status || "",
        deliveryEvidence: record.delivery_evidence || "",
        createdAt: record.created_at,
        fingerprint: record.fingerprint || null,
        lastVerification: record.last_verification || null,
        demo: Boolean(record.demo),
        status: record.status || "Pending"
      }));

    res.json(records);
  } catch (error) {
    console.error("Failed to load records:", error);
    res.status(500).json({ error: "Could not load transaction records." });
  }
});

// Save a new record
app.post("/api/records", (req, res) => {
  try {
    const body = req.body || {};
    const utr = typeof body.utr === "string" ? body.utr.trim() : "";
    const invoiceId = typeof body.invoiceId === "string" ? body.invoiceId.trim() : "";
    const buyer = typeof body.buyer === "string" ? body.buyer.trim() : "";
    const payer = typeof body.payer === "string" ? body.payer.trim() : "";
    const amount = Number(body.amount);
    const date = typeof body.date === "string" ? body.date.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const deliveryStatus = typeof body.deliveryStatus === "string" ? body.deliveryStatus.trim() : "";
    const deliveryEvidence = typeof body.deliveryEvidence === "string" ? body.deliveryEvidence.trim() : "";

    if (!utr || !buyer || !payer || !date || !description || !deliveryStatus) {
      return res.status(400).json({
        error: "UTR, buyer, payer, date, description, and delivery status are required."
      });
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        error: "A transaction amount greater than zero is required."
      });
    }

    const duplicate = db.prepare(
      "SELECT id FROM records WHERE lower(COALESCE(utr, title)) = lower(?)"
    ).get(utr);
    if (duplicate) {
      return res.status(409).json({
        error: "That UTR / transaction reference already exists."
      });
    }

    const result = db.prepare(`
      INSERT INTO records (
        title, description, status, utr, invoice_id, buyer, payer, amount,
        transaction_date, delivery_status, delivery_evidence, fingerprint,
        last_verification, demo, created_at
      ) VALUES (?, ?, 'Pending', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      utr,
      description,
      utr,
      invoiceId,
      buyer,
      payer,
      amount,
      date,
      deliveryStatus,
      deliveryEvidence,
      typeof body.fingerprint === "string" ? body.fingerprint : null,
      typeof body.lastVerification === "string" ? body.lastVerification : null,
      body.demo ? 1 : 0,
      typeof body.createdAt === "string" ? body.createdAt : new Date().toISOString()
    );

    const record = db.prepare("SELECT * FROM records WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json({
      id: record.id,
      utr: record.utr || record.title || "",
      invoiceId: record.invoice_id || "",
      buyer: record.buyer || "",
      payer: record.payer || "",
      amount: Number(record.amount) || 0,
      date: record.transaction_date || "",
      description: record.description || "",
      deliveryStatus: record.delivery_status || "",
      deliveryEvidence: record.delivery_evidence || "",
      createdAt: record.created_at,
      fingerprint: record.fingerprint || null,
      lastVerification: record.last_verification || null,
      demo: Boolean(record.demo)
    });
  } catch (error) {
    console.error("Failed to save record:", error);
    res.status(500).json({ error: "Could not save the transaction record." });
  }
});

// Update SQLite evidence metadata for an existing transaction.
app.patch("/api/records/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "A valid transaction ID is required." });
    }

    const existing = db.prepare("SELECT * FROM records WHERE id = ?").get(id);
    if (!existing) {
      return res.status(404).json({ error: "Transaction record could not be found." });
    }

    const fingerprint = typeof req.body?.fingerprint === "string"
      ? req.body.fingerprint
      : existing.fingerprint;
    const lastVerification = typeof req.body?.lastVerification === "string"
      ? req.body.lastVerification
      : existing.last_verification;

    db.prepare(`
      UPDATE records
      SET fingerprint = ?, last_verification = ?
      WHERE id = ?
    `).run(fingerprint, lastVerification, id);

    const record = db.prepare("SELECT * FROM records WHERE id = ?").get(id);
    res.json({
      id: record.id,
      utr: record.utr || record.title || "",
      invoiceId: record.invoice_id || "",
      buyer: record.buyer || "",
      payer: record.payer || "",
      amount: Number(record.amount) || 0,
      date: record.transaction_date || "",
      description: record.description || "",
      deliveryStatus: record.delivery_status || "",
      deliveryEvidence: record.delivery_evidence || "",
      createdAt: record.created_at,
      fingerprint: record.fingerprint || null,
      lastVerification: record.last_verification || null,
      demo: Boolean(record.demo)
    });
  } catch (error) {
    console.error("Failed to update record fingerprint:", error);
    res.status(500).json({ error: "Could not save the fingerprint to SQLite." });
  }
});
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "LienGuard backend is healthy"
  });
});
app.listen(PORT, () => {
  console.log(`LienGuard running at http://localhost:${PORT}`);
});