const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration
app.use(cors({
    origin: [
        "https://lienguard-frontend.vercel.app",
        "http://localhost:3000",
        "http://127.0.0.1:5500"
    ]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Convert database fields into frontend format
function formatRecord(row) {
    return {
        id: row.id,
        utr: row.utr || row.title || "",
        invoiceId: row.invoice_id || "",
        buyer: row.buyer || "",
        payer: row.payer || "",
        amount: Number(row.amount) || 0,
        date: row.transaction_date || "",
        description: row.description || "",
        deliveryStatus: row.delivery_status || row.status || "Pending",
        deliveryEvidence: row.delivery_evidence || "",
        fingerprint: row.fingerprint || null,
        lastVerification: row.last_verification || null,
        createdAt: row.created_at,
        demo: Boolean(row.demo)
    };
}

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "LienGuard backend is running"
    });
});

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        message: "LienGuard backend is healthy"
    });
});

// Get all records
app.get("/api/records", (req, res) => {
    try {
        const records = db.prepare(
            "SELECT * FROM records ORDER BY id DESC"
        ).all();

        res.json(records.map(formatRecord));

    } catch (error) {
        console.error("Error loading records:", error);

        res.status(500).json({
            error: "Could not load records"
        });
    }
});

// Add a new transaction
app.post("/api/records", (req, res) => {
    try {
        const body = req.body || {};

        const utr = String(body.utr || body.title || "").trim();
        const invoiceId = body.invoiceId || "";
        const buyer = body.buyer || "";
        const payer = body.payer || "";
        const amount = Number(body.amount) || 0;
        const date = body.date || "";
        const description = body.description || "";
        const deliveryStatus = body.deliveryStatus || "Pending";
        const deliveryEvidence = body.deliveryEvidence || "";

        if (!utr) {
            return res.status(400).json({
                error: "UTR is required"
            });
        }

        const result = db.prepare(`
            INSERT INTO records (
                title,
                description,
                status,
                utr,
                invoice_id,
                buyer,
                payer,
                amount,
                transaction_date,
                delivery_status,
                delivery_evidence,
                fingerprint,
                last_verification,
                demo
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            utr,
            description,
            deliveryStatus,
            utr,
            invoiceId,
            buyer,
            payer,
            amount,
            date,
            deliveryStatus,
            deliveryEvidence,
            body.fingerprint || null,
            body.lastVerification || null,
            body.demo ? 1 : 0
        );

        const record = db.prepare(
            "SELECT * FROM records WHERE id = ?"
        ).get(result.lastInsertRowid);

        res.status(201).json(formatRecord(record));

    } catch (error) {
        console.error("Error adding transaction:", error);

        res.status(500).json({
            error: "Could not add transaction"
        });
    }
});

// Update a transaction
app.patch("/api/records/:id", (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid record ID"
            });
        }

        const existing = db.prepare(
            "SELECT * FROM records WHERE id = ?"
        ).get(id);

        if (!existing) {
            return res.status(404).json({
                error: "Record not found"
            });
        }

        const body = req.body || {};

        const fingerprint =
            body.fingerprint !== undefined
                ? body.fingerprint
                : existing.fingerprint;

        const lastVerification =
            body.lastVerification !== undefined
                ? body.lastVerification
                : existing.last_verification;

        const title = body.utr || body.title || existing.title;
        const description =
            body.description ?? existing.description;

        const status =
            body.deliveryStatus ||
            body.status ||
            existing.status;

        db.prepare(`
            UPDATE records
            SET
                title = ?,
                description = ?,
                status = ?,
                utr = ?,
                invoice_id = ?,
                buyer = ?,
                payer = ?,
                amount = ?,
                transaction_date = ?,
                delivery_status = ?,
                delivery_evidence = ?,
                fingerprint = ?,
                last_verification = ?
            WHERE id = ?
        `).run(
            title,
            description,
            status,
            body.utr ?? existing.utr,
            body.invoiceId ?? existing.invoice_id,
            body.buyer ?? existing.buyer,
            body.payer ?? existing.payer,
            body.amount ?? existing.amount,
            body.date ?? existing.transaction_date,
            body.deliveryStatus ?? existing.delivery_status,
            body.deliveryEvidence ?? existing.delivery_evidence,
            fingerprint,
            lastVerification,
            id
        );

        const updatedRecord = db.prepare(
            "SELECT * FROM records WHERE id = ?"
        ).get(id);

        res.json(formatRecord(updatedRecord));

    } catch (error) {
        console.error("Error updating transaction:", error);

        res.status(500).json({
            error: "Could not update transaction"
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`LienGuard backend running on port ${PORT}`);
});