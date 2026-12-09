(() => {
  "use strict";

  const STORAGE_KEY = "lienguard.demo.records.v1";
  const API_BASE = "https://lienguard-56rq.onrender.com";

  const main = document.getElementById("mainContent");
  const toastRegion = document.getElementById("toastRegion");

  const pageLabels = {
    dashboard: "Dashboard",
    transactions: "Transactions",
    vault: "Evidence Vault",
    risk: "Risk Checker",
    dossier: "Dossier Generator",
    settings: "Settings"
  };

  const icons = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    arrows: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h12l-3-3M17 17H5l3 3"/><path d="M19 7v3M5 17v-3"/></svg>',
    vault: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5.5h16v15H4z"/><path d="M7 5.5V3h10v2.5M4 9h16"/><circle cx="12" cy="14" r="2.5"/><path d="M12 16.5v1.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3 20 6v5.5c0 5.1-3.4 8.5-8 9.8-4.6-1.3-8-4.7-8-9.8V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v5h5M9 13h6M9 16.5h6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 4.5 1.2c-.8 1.1-2.2 1.3-2.2 3M12 17.2v.1"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5M12 17.2v.1"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 3.5h9l5 5v12H5z"/><path d="M14 3.5v5h5M8 13h8M8 16.5h8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    shieldCheck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3 20 6v5.5c0 5.1-3.4 8.5-8 9.8-4.6-1.3-8-4.7-8-9.8V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>'
  };

  function icon(name) {
    return icons[name] || "";
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function notify(message, type) {
    const toast = document.createElement("div");
    toast.className = "toast " + (type || "");
    toast.textContent = message;
    toastRegion.appendChild(toast);
    window.setTimeout(() => toast.remove(), 4200);
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(Number(amount) || 0);
  }

  function formatDate(date) {
    if (!date) return "Not provided";

    const parsed = new Date(
      date + (String(date).length === 10 ? "T00:00:00" : "")
    );

    return Number.isNaN(parsed.getTime())
      ? String(date)
      : new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        }).format(parsed);
  }

  function samePerson(a, b) {
    return String(a || "").trim().toLocaleLowerCase() ===
      String(b || "").trim().toLocaleLowerCase();
  }

  const seedRecords = [
    {
      id: "demo-utr-1001",
      utr: "DEMO-UTR-1001",
      invoiceId: "INV-2026-041",
      buyer: "Aarav Mehta",
      payer: "Aarav Mehta",
      amount: 18500,
      date: "2026-11-18",
      description: "Custom leather laptop sleeves — 5 units",
      deliveryStatus: "Delivered",
      deliveryEvidence: "Courier delivery confirmation saved",
      createdAt: "2026-11-18T10:15:00.000Z",
      fingerprint: null,
      demo: true
    },
    {
      id: "demo-utr-1002",
      utr: "DEMO-UTR-1002",
      invoiceId: "ORD-78219",
      buyer: "Mira Shah",
      payer: "K. Shah",
      amount: 7400,
      date: "2026-11-16",
      description: "Brand identity design and source files",
      deliveryStatus: "Delivered",
      deliveryEvidence: "",
      createdAt: "2026-11-16T08:20:00.000Z",
      fingerprint: null,
      demo: true
    },
    {
      id: "demo-utr-1003",
      utr: "DEMO-UTR-1003",
      invoiceId: "",
      buyer: "Devika Rao",
      payer: "Devika Rao",
      amount: 3200,
      date: "2026-11-14",
      description: "Handmade ceramic tableware set",
      deliveryStatus: "In transit",
      deliveryEvidence: "",
      createdAt: "2026-11-14T06:30:00.000Z",
      fingerprint: null,
      demo: true
    },
    {
      id: "demo-utr-1004",
      utr: "DEMO-UTR-1004",
      invoiceId: "INV-2026-038",
      buyer: "Kabir Nair",
      payer: "Kabir Nair",
      amount: 12600,
      date: "2026-11-12",
      description: "Website maintenance — quarterly plan",
      deliveryStatus: "Delivered",
      deliveryEvidence: "Work completion email archived",
      createdAt: "2026-11-12T12:05:00.000Z",
      fingerprint: null,
      demo: true
    }
  ];

  let records = [];
  let currentPage = "dashboard";
  let vaultQuery = "";
  let selectedDossierId = "";
  let showTransactionForm = false;
  let memoryOnly = false;
  let loadingRecords = true;

  async function readRecords() {
    loadingRecords = true;

    try {
      const response = await fetch(`${API_BASE}/api/records`, {
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        let message = "Could not load transaction records.";

        try {
          const payload = await response.json();
          if (payload.error) message = payload.error;
        } catch (_) {}

        throw new Error(message);
      }

      const payload = await response.json();

      if (!Array.isArray(payload)) {
        throw new Error("The records API returned invalid data.");
      }

      records = payload.filter(
        (record) => record && typeof record.utr === "string"
      );

      memoryOnly = false;
    } catch (error) {
      records = seedRecords.map((record) => ({ ...record }));
      memoryOnly = true;

      console.error(
        "LienGuard could not load SQLite records:",
        error
      );

      notify(
        `${error.message || "Could not load records."} Demo data is available for this session only.`,
        "warning"
      );
    } finally {
      loadingRecords = false;
    }
  }

  function saveRecords() {
    return !memoryOnly;
  }

  function canonicalRecord(record) {
    return JSON.stringify({
      utr: String(record.utr || "").trim(),
      invoiceId: String(record.invoiceId || "").trim(),
      buyer: String(record.buyer || "").trim(),
      payer: String(record.payer || "").trim(),
      amount: Number(record.amount),
      date: String(record.date || ""),
      description: String(record.description || "").trim(),
      deliveryStatus: String(record.deliveryStatus || ""),
      deliveryEvidence: String(record.deliveryEvidence || "").trim()
    });
  }

  async function fingerprintFor(record) {
    if (
      !window.crypto ||
      !window.crypto.subtle ||
      typeof TextEncoder === "undefined"
    ) {
      return null;
    }

    const bytes = new TextEncoder().encode(canonicalRecord(record));
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);

    return Array.from(
      new Uint8Array(digest),
      (byte) => byte.toString(16).padStart(2, "0")
    ).join("");
  }

  function statusInfo(record) {
    if (record.lastVerification === "changed") {
      return {
        text: "Changed",
        className: "status-review"
      };
    }

    if (record.lastVerification === "verified") {
      return {
        text: "Verified",
        className: "status-ok"
      };
    }

    if (record.fingerprint) {
      return {
        text: "Fingerprint saved",
        className: "status-ok"
      };
    }

    return {
      text: "Not fingerprinted",
      className: "status-pending"
    };
  }

  function recordWarnings(record) {
    const warnings = [];

    if (!samePerson(record.buyer, record.payer)) {
      warnings.push(
        "Buyer and payer names differ. This is a review prompt only; a mismatch alone does not prove fraud."
      );
    }

    if (!String(record.invoiceId || "").trim()) {
      warnings.push(
        "Invoice or order ID is missing, so the transaction may be harder to match to a sales record."
      );
    }

    if (!String(record.deliveryEvidence || "").trim()) {
      warnings.push("No delivery/work evidence reference is saved.");
    }

    if (
      !record.utr ||
      !record.buyer ||
      !record.payer ||
      !Number(record.amount) ||
      !record.date ||
      !record.description ||
      !record.deliveryStatus
    ) {
      warnings.push(
        "One or more core transaction details are incomplete."
      );
    }

    return warnings;
  }

  function recordById(id) {
    const requestedId = String(id == null ? "" : id);

    return records.find(
      (record) => String(record.id) === requestedId
    );
  }

  function getCurrentStatus(record) {
    return statusInfo(record);
  }

  function transactionRow(record) {
    const warnings = recordWarnings(record);

    const status = warnings.length
      ? '<span class="status status-review">Needs review</span>'
      : '<span class="status status-ok">Recorded</span>';

    return `<tr>
      <td>
        <span class="primary-cell">${escapeHtml(record.utr)}</span>
        <span class="secondary-cell">${escapeHtml(record.invoiceId || "No invoice ID")}</span>
      </td>
      <td>
        <span class="primary-cell">${escapeHtml(record.buyer || "Buyer not provided")}</span>
        <span class="secondary-cell">${escapeHtml(formatDate(record.date))}</span>
      </td>
      <td class="amount-cell">${escapeHtml(formatCurrency(record.amount))}</td>
      <td>${status}</td>
      <td>
        <button class="table-action" type="button"
          data-action="view-vault"
          data-id="${escapeHtml(record.id)}">View</button>
      </td>
    </tr>`;
  }

  function pageHeading(title, subtitle, action) {
    return `<div class="page-heading">
      <div>
        <div class="eyebrow">LIENGUARD WORKSPACE</div>
        <h1>${title}</h1>
        <p class="page-subtitle">${subtitle}</p>
      </div>
      ${action || ""}
    </div>`;
  }

  function renderDashboard() {
    const needsReview = records.filter(
      (record) => recordWarnings(record).length > 0
    ).length;

    const verified = records.filter(
      (record) => record.lastVerification === "verified"
    ).length;

    const recent = [...records]
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .slice(0, 5);

    return `${pageHeading(
      'Good day, shopkeeper <span aria-hidden="true">✦</span>',
      "Your transaction records and supporting details, all in one place.",
      `<button class="button button-primary" type="button" data-action="show-add-form">${icon("plus")} Add transaction</button>`
    )}

      <section class="dashboard-banner" aria-label="Demo data notice">
        <div class="banner-left">
          <span class="banner-icon">${icon("shieldCheck")}</span>
          <div class="banner-copy">
            <strong>Welcome to your LienGuard workspace</strong>
            <span>Sample records may be shown if the API is unavailable. Records you add are saved to SQLite.</span>
          </div>
        </div>
        <span class="banner-tag">SAMPLE DATA</span>
      </section>

      <section class="stat-grid" aria-label="Workspace summary">
        <article class="stat-card">
          <div class="stat-head">
            <span>Total transactions</span>
            <span class="stat-icon">${icon("arrows")}</span>
          </div>
          <div class="stat-value">
            <strong>${records.length}</strong>
            <span>records</span>
          </div>
          <div class="stat-foot">${memoryOnly ? "Session fallback data" : "Saved in SQLite"}</div>
        </article>

        <article class="stat-card">
          <div class="stat-head">
            <span>Evidence records</span>
            <span class="stat-icon green">${icon("vault")}</span>
          </div>
          <div class="stat-value">
            <strong>${records.filter((record) => record.fingerprint).length}</strong>
            <span>fingerprinted</span>
          </div>
          <div class="stat-foot">SHA-256 fingerprints saved</div>
        </article>

        <article class="stat-card">
          <div class="stat-head">
            <span>Needs review</span>
            <span class="stat-icon orange">${icon("alert")}</span>
          </div>
          <div class="stat-value">
            <strong>${needsReview}</strong>
            <span>transactions</span>
          </div>
          <div class="stat-foot">Based on transparent record checks</div>
        </article>

        <article class="stat-card">
          <div class="stat-head">
            <span>Demo verifications</span>
            <span class="stat-icon green">${icon("check")}</span>
          </div>
          <div class="stat-value">
            <strong>${verified}</strong>
            <span>successful</span>
          </div>
          <div class="stat-foot">Checks performed in this browser</div>
        </article>
      </section>

      <div class="dashboard-grid">
        <section class="panel">
          <div class="panel-header">
            <div class="panel-heading">
              <div>
                <h2>Recent transactions</h2>
                <p>Your latest saved records</p>
              </div>
            </div>
            <button class="text-button" type="button" data-page="transactions">View all →</button>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Buyer / date</th>
                  <th>Amount</th>
                  <th>Review status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${recent.length
                  ? recent.map(transactionRow).join("")
                  : '<tr><td colspan="5"><div class="empty-state">No transactions yet. Add one to get started.</div></td></tr>'}
              </tbody>
            </table>
          </div>
        </section>

        <section class="panel quick-panel">
          <div class="panel-header">
            <div class="panel-heading">
              <div>
                <h2>Quick actions</h2>
                <p>Pick up where you left off</p>
              </div>
            </div>
          </div>

          <div class="quick-actions">
            <button type="button" class="quick-action" data-page="transactions">
              <span class="quick-action-icon">${icon("plus")}</span>
              <span class="quick-action-copy">
                <strong>Add a transaction</strong>
                <small>Record payment and order details</small>
              </span>
              <span class="quick-arrow">›</span>
            </button>

            <button type="button" class="quick-action" data-page="vault">
              <span class="quick-action-icon">${icon("vault")}</span>
              <span class="quick-action-copy">
                <strong>Open evidence vault</strong>
                <small>Review records and fingerprints</small>
              </span>
              <span class="quick-arrow">›</span>
            </button>

            <button type="button" class="quick-action" data-page="dossier">
              <span class="quick-action-icon">${icon("file")}</span>
              <span class="quick-action-copy">
                <strong>Prepare a dossier</strong>
                <small>Create a printable record summary</small>
              </span>
              <span class="quick-arrow">›</span>
            </button>
          </div>

          <div class="trust-note">
            ${icon("lock")}
            <span>${memoryOnly
              ? "API unavailable: showing session fallback data."
              : "SQLite-backed demo data: this is not immutable or court-certified evidence."}</span>
          </div>
        </section>
      </div>`;
  }

  function renderTransactionPage() {
    return `${pageHeading(
      "Record a transaction",
      "Keep payment details and supporting context together for easier follow-up.",
      `<button class="button button-secondary" type="button" data-action="show-transactions">← All transactions</button>`
    )}

      <div class="content-grid">
        <section class="form-card">
          <h2>Transaction details</h2>
          <p class="form-intro">Fields marked required must be completed. This demo stores information in SQLite; it does not contact a bank or payment provider.</p>

          <form id="transactionForm" novalidate>
            <div class="form-grid">
              <div class="field">
                <label for="utr">UTR / transaction reference *</label>
                <input id="utr" name="utr" autocomplete="off" required maxlength="100" placeholder="e.g. UTR20261118001">
                <span class="field-hint">Use the reference shown by your payment provider.</span>
              </div>

              <div class="field">
                <label for="invoiceId">Invoice or order ID <span class="optional">(optional)</span></label>
                <input id="invoiceId" name="invoiceId" maxlength="100" placeholder="e.g. INV-2026-042">
              </div>

              <div class="field">
                <label for="buyer">Buyer name *</label>
                <input id="buyer" name="buyer" required maxlength="120" placeholder="Name on the order">
              </div>

              <div class="field">
                <label for="payer">Payer name *</label>
                <input id="payer" name="payer" required maxlength="120" placeholder="Name shown by payment provider">
                <span class="field-hint">If the names differ, we’ll flag the record for manual review.</span>
              </div>

              <div class="field">
                <label for="amount">Transaction amount (INR) *</label>
                <input id="amount" name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" required placeholder="0.00">
              </div>

              <div class="field">
                <label for="date">Transaction date *</label>
                <input id="date" name="date" type="date" required>
              </div>

              <div class="field field-full">
                <label for="description">Product or service description *</label>
                <textarea id="description" name="description" maxlength="600" required placeholder="What was sold or delivered?"></textarea>
              </div>

              <div class="field">
                <label for="deliveryStatus">Delivery / service status *</label>
                <select id="deliveryStatus" name="deliveryStatus" required>
                  <option value="">Select a status</option>
                  <option>Delivered</option>
                  <option>In transit</option>
                  <option>Service completed</option>
                  <option>Pending</option>
                  <option>Not applicable</option>
                </select>
              </div>

              <div class="field">
                <label for="deliveryEvidence">Delivery evidence reference <span class="optional">(optional)</span></label>
                <input id="deliveryEvidence" name="deliveryEvidence" maxlength="300" placeholder="e.g. Courier receipt or email saved">
                <span class="field-hint">Enter a description or reference only. File upload is not implemented in this demo.</span>
              </div>
            </div>

            <div id="formAlert" class="inline-alert" role="status"></div>

            <div class="form-actions">
              <button class="button button-primary" type="submit">${icon("plus")} Save transaction</button>
              <button class="button button-secondary" type="reset">Clear form</button>
              <span class="field-hint">* Required fields</span>
            </div>
          </form>
        </section>

        <aside>
          <section class="info-card">
            <h2>Before you save</h2>
            <p>Clear records make it easier to follow a payment over time. Only enter information you have a legitimate reason to keep.</p>

            <div class="mini-list">
              <div class="mini-list-item">
                <span class="tiny-icon">${icon("doc")}</span>
                <span>
                  <strong>Keep references consistent</strong>
                  <small>Use the exact UTR or order number from the source record.</small>
                </span>
              </div>

              <div class="mini-list-item">
                <span class="tiny-icon">${icon("shield")}</span>
                <span>
                  <strong>Name differences need context</strong>
                  <small>A payer/buyer mismatch is a prompt for review, not proof of fraud.</small>
                </span>
              </div>

              <div class="mini-list-item">
                <span class="tiny-icon">${icon("lock")}</span>
                <span>
                  <strong>Demo storage is local</strong>
                  <small>No AWS services, authentication, or protected evidence storage are connected.</small>
                </span>
              </div>
            </div>
          </section>
        </aside>
      </div>`;
  }

  function renderTransactions() {
    const sorted = [...records].sort(
      (a, b) => String(b.date).localeCompare(String(a.date))
    );

    return `${pageHeading(
      "Transactions",
      "Your saved payment records. Entries marked as sample are included for the demo.",
      `<button class="button button-primary" type="button" data-action="show-add-form">${icon("plus")} Add transaction</button>`
    )}

      <section class="panel">
        <div class="panel-header">
          <div class="panel-heading">
            <div>
              <h2>All transactions <span class="secondary-cell">${records.length} records</span></h2>
              <p>Review transaction details and open associated evidence metadata.</p>
            </div>
          </div>
          <span class="demo-pill">DEMO DATA</span>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>UTR / invoice</th>
                <th>Buyer / date</th>
                <th>Payer</th>
                <th>Amount</th>
                <th>Delivery</th>
                <th>Review</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${sorted.length
                ? sorted.map((record) => {
                    const warnings = recordWarnings(record);

                    return `<tr>
                      <td>
                        <span class="primary-cell">${escapeHtml(record.utr)}</span>
                        <span class="secondary-cell">${escapeHtml(record.invoiceId || "No invoice ID")}${record.demo ? " · sample" : ""}</span>
                      </td>
                      <td>
                        <span class="primary-cell">${escapeHtml(record.buyer || "Not provided")}</span>
                        <span class="secondary-cell">${escapeHtml(formatDate(record.date))}</span>
                      </td>
                      <td>${escapeHtml(record.payer || "Not provided")}</td>
                      <td class="amount-cell">${escapeHtml(formatCurrency(record.amount))}</td>
                      <td>${escapeHtml(record.deliveryStatus || "Not provided")}</td>
                      <td>${warnings.length
                        ? '<span class="status status-review">Review</span>'
                        : '<span class="status status-ok">Complete</span>'}</td>
                      <td>
                        <button class="table-action" type="button" data-action="view-vault" data-id="${escapeHtml(record.id)}">Evidence</button>
                      </td>
                    </tr>`;
                  }).join("")
                : '<tr><td colspan="7"><div class="empty-state">No transactions saved yet. Add your first transaction to start organizing records.</div></td></tr>'}
            </tbody>
          </table>
        </div>
      </section>`;
  }

  function renderVaultCard(record) {
    const status = getCurrentStatus(record);

    return `<article class="vault-card">
      <div class="vault-card-top">
        <div class="vault-card-title">
          <span class="record-icon">${icon("vault")}</span>
          <span>
            <strong>${escapeHtml(record.utr)}</strong>
            <small>${escapeHtml(record.invoiceId || "No invoice / order ID")} · ${escapeHtml(formatDate(record.date))}</small>
          </span>
        </div>
        <span class="status ${status.className}">${escapeHtml(status.text)}</span>
      </div>

      <div class="vault-card-data">
        <div>
          <span class="data-label">Buyer / payer</span>
          <span class="data-value">${escapeHtml(record.buyer || "Not provided")} / ${escapeHtml(record.payer || "Not provided")}</span>
        </div>
        <div>
          <span class="data-label">Amount</span>
          <span class="data-value">${escapeHtml(formatCurrency(record.amount))}</span>
        </div>
        <div>
          <span class="data-label">Delivery status</span>
          <span class="data-value">${escapeHtml(record.deliveryStatus || "Not provided")}</span>
        </div>
        <div>
          <span class="data-label">Delivery evidence</span>
          <span class="data-value">${record.deliveryEvidence ? "Reference saved" : "Not provided"}</span>
        </div>
      </div>

      <div class="fingerprint-row">
        <div class="fingerprint">
          <span class="data-label">SHA-256 fingerprint · ${record.fingerprint ? "saved" : "not generated"}</span>
          <code>${escapeHtml(record.fingerprint || "Generate a fingerprint to create a comparison baseline.")}</code>
        </div>

        <div class="vault-actions">
          <button class="button button-secondary button-small" type="button" data-action="fingerprint" data-id="${escapeHtml(record.id)}">
            ${record.fingerprint ? "Recalculate & verify" : "Generate fingerprint"}
          </button>
        </div>
      </div>

      ${record.lastVerification === "changed"
        ? '<div class="inline-alert visible alert-error">The recalculated fingerprint differs from the saved fingerprint. Review the current record; this demo cannot establish when or how it changed.</div>'
        : ""}
    </article>`;
  }

  function renderVaultRows() {
    const container = document.getElementById("vaultList");

    if (!container) return;

    const query = vaultQuery.trim().toLocaleLowerCase();

    const filtered = records.filter((record) =>
      `${record.utr} ${record.invoiceId || ""}`
        .toLocaleLowerCase()
        .includes(query)
    );

    document.getElementById("vaultCount").textContent =
      `${filtered.length} of ${records.length} records`;

    container.innerHTML = filtered.length
      ? filtered.map(renderVaultCard).join("")
      : `<div class="panel empty-state">${records.length
          ? "No records match that UTR or invoice ID. Try a different search."
          : "Your evidence vault is empty. Add a transaction to create a record."}</div>`;
  }

  function renderVault() {
    return `${pageHeading(
      "Evidence vault",
      "Keep transaction metadata and compare saved SHA-256 fingerprints.",
      `<button class="button button-secondary" type="button" data-page="transactions">${icon("plus")} Add transaction</button>`
    )}

      <div class="dashboard-banner">
        <div class="banner-left">
          <span class="banner-icon">${icon("lock")}</span>
          <div class="banner-copy">
            <strong>SQLite-backed evidence metadata</strong>
            <span>Fingerprints compare saved transaction fields; they do not prove who created a record or when. This is not court-certified evidence.</span>
          </div>
        </div>
        <span class="banner-tag">SQLITE</span>
      </div>

      <div class="search-toolbar">
        <label class="search-box">
          <span>${icon("search")}</span>
          <input id="vaultSearch" type="search" aria-label="Search by UTR or invoice ID" placeholder="Search by UTR or invoice ID…" value="${escapeHtml(vaultQuery)}">
        </label>
        <button class="button button-secondary" type="button" data-action="clear-search">Clear</button>
      </div>

      <p class="filter-count" id="vaultCount"></p>
      <section class="vault-list" id="vaultList" aria-live="polite"></section>`;
  }

  function renderRisk() {
    const flagged = records.filter(
      (record) => recordWarnings(record).length > 0
    );

    const recordsHtml = records.map((record) => {
      const warnings = recordWarnings(record);

      return `<article class="risk-record">
        <div class="risk-record-header">
          <div>
            <strong>${escapeHtml(record.utr)}</strong>
            <small>${escapeHtml(record.buyer || "Buyer not provided")} · ${escapeHtml(formatCurrency(record.amount))}</small>
          </div>
          <span class="status ${warnings.length ? "status-review" : "status-ok"}">
            ${warnings.length ? `${warnings.length} checks to review` : "No rule flags"}
          </span>
        </div>

        <div class="risk-flags">
          ${warnings.length
            ? warnings.map((warning) => `<span class="risk-flag">${escapeHtml(warning)}</span>`).join("")
            : '<span class="risk-flag risk-clear">All configured completeness checks passed. This does not indicate the transaction is risk-free.</span>'}
        </div>
      </article>`;
    }).join("");

    return `${pageHeading(
      "Risk checker",
      "Transparent record-completeness checks to help you decide what to review."
    )}

      <div class="risk-summary">
        <span class="risk-summary-icon">${icon("alert")}</span>
        <span>
          <strong>${flagged.length} of ${records.length} records have review prompts</strong>
          <p>Rules only check information present in your records. They do not identify criminals or guarantee fraud detection.</p>
        </span>
      </div>

      <section class="risk-list">
        ${records.length
          ? recordsHtml
          : '<div class="panel empty-state">No records are available to check. Add a transaction first.</div>'}
      </section>`;
  }

  function reportFields(record) {
    const verification =
      record.lastVerification === "verified"
        ? "Fingerprint matches saved baseline on last check"
        : record.lastVerification === "changed"
          ? "Fingerprint mismatch on last check"
          : record.fingerprint
            ? "Fingerprint saved; not yet recalculated"
            : "No fingerprint generated";

    return [
      ["UTR / transaction reference", record.utr],
      ["Invoice / order ID", record.invoiceId || "Not provided"],
      ["Buyer name", record.buyer || "Not provided"],
      ["Payer name", record.payer || "Not provided"],
      ["Amount", formatCurrency(record.amount)],
      ["Transaction date", formatDate(record.date)],
      ["Product / service", record.description || "Not provided"],
      ["Delivery status", record.deliveryStatus || "Not provided"],
      ["Delivery evidence reference", record.deliveryEvidence || "Not provided"],
      ["Evidence fingerprint (SHA-256)", record.fingerprint || "Not available"],
      ["Verification result", verification],
      [
        "Report generated",
        new Intl.DateTimeFormat("en-IN", {
          dateStyle: "medium",
          timeStyle: "short"
        }).format(new Date())
      ]
    ];
  }

  function renderDossierPreview() {
    const record = recordById(selectedDossierId) || records[0];

    if (!record) {
      return `<div class="panel empty-state">No transactions available. Add a transaction before preparing a report.</div>`;
    }

    selectedDossierId = record.id;

    return `<section class="dossier-preview">
      <div class="preview-head">
        <div>
          <h2>Transaction record summary</h2>
          <small>Preview from the SQLite-backed transaction record</small>
        </div>
        <span class="status ${getCurrentStatus(record).className}">${escapeHtml(getCurrentStatus(record).text)}</span>
      </div>

      <div class="report-content">
        <div class="report-title">Transaction evidence summary</div>

        <p class="report-lead">
          A factual summary of information saved in LienGuard.
          Confirm all details against original source records.
        </p>

        <div class="report-grid">
          ${reportFields(record).map(([label, value]) =>
            `<div class="report-item">
              <span class="data-label">${escapeHtml(label)}</span>
              <span class="data-value">${escapeHtml(value)}</span>
            </div>`
          ).join("")}
        </div>

        <div class="disclaimer">
          This report contains SQLite-backed, user-provided information.
          It is not legally certified evidence, does not verify the underlying transaction, and does not guarantee an account unfreeze or any other outcome.
        </div>
      </div>
    </section>`;
  }

  function renderDossier() {
    selectedDossierId = recordById(selectedDossierId)
      ? selectedDossierId
      : (records[0] ? records[0].id : "");

    return `${pageHeading(
      "Dossier generator",
      "Prepare a printable summary of one saved transaction."
    )}

      <div class="dossier-controls">
        <div class="field">
          <label for="dossierSelect">Choose a transaction</label>
          <select id="dossierSelect" ${records.length ? "" : "disabled"}>
            ${records.length
              ? records.map((record) =>
                  `<option value="${escapeHtml(record.id)}" ${record.id === selectedDossierId ? "selected" : ""}>
                    ${escapeHtml(record.utr)} — ${escapeHtml(record.buyer || "Buyer not provided")}
                  </option>`
                ).join("")
              : '<option value="">No transactions available</option>'}
          </select>
        </div>

        <button class="button button-primary" type="button" data-action="print-report" ${records.length ? "" : "disabled"}>
          ${icon("file")} Open printable report
        </button>
      </div>

      <div id="dossierPreview">${renderDossierPreview()}</div>`;
  }

  function renderSettings() {
    return `${pageHeading(
      "Settings & guidance",
      "Understand what this local demo does—and what it does not do."
    )}

      <div class="settings-grid">
        <section class="info-card">
          <h2>Data and privacy</h2>
          <p>LienGuard stores transaction records in the SQLite database served by Express. The existing browser fallback is used only when the API cannot be reached.</p>

          <div class="settings-row">
            <span>
              <strong>Current storage</strong>
              <small>${memoryOnly
                ? "Session fallback only — the records API is unavailable."
                : "SQLite database on the backend server."}</small>
            </span>
            <span class="status ${memoryOnly ? "status-review" : "status-pending"}">
              ${memoryOnly ? "API unavailable" : "SQLite database"}
            </span>
          </div>

          <div class="settings-row">
            <span>
              <strong>AWS services</strong>
              <small>No authentication, API, database, or protected evidence service is connected.</small>
            </span>
            <span class="status status-pending">Not connected</span>
          </div>

          <div class="settings-actions">
            <button class="button button-secondary" type="button" data-action="export-data">Export JSON backup</button>
            <button class="button button-danger" type="button" data-action="reset-data">Reload SQLite records</button>
          </div>
        </section>

        <section class="info-card">
          <h2>AWS integration preparation</h2>
          <p>The frontend can later be connected to server-side AWS services. Never put AWS credentials or secret keys in browser code.</p>

          <div class="mini-list">
            <div class="mini-list-item">
              <span class="tiny-icon">${icon("shield")}</span>
              <span>
                <strong>Amazon Cognito</strong>
                <small>Authentication and user identity, when implemented.</small>
              </span>
            </div>

            <div class="mini-list-item">
              <span class="tiny-icon">${icon("arrows")}</span>
              <span>
                <strong>API Gateway + Lambda</strong>
                <small>Authenticated API requests and backend processing.</small>
              </span>
            </div>

            <div class="mini-list-item">
              <span class="tiny-icon">${icon("vault")}</span>
              <span>
                <strong>DynamoDB + S3 Object Lock</strong>
                <small>Transaction metadata and protected evidence storage, when properly configured.</small>
              </span>
            </div>
          </div>
        </section>

        <section class="info-card">
          <h2>How verification works</h2>
          <p>A SHA-256 fingerprint is calculated from selected SQLite transaction fields using the browser Web Crypto API. Verify recalculates those fields and compares the result with the fingerprint saved for that same SQLite record ID. A match only means the current transaction data produces the saved digest; it does not establish authenticity, a trusted timestamp, or immutability.</p>
        </section>

        <section class="info-card">
          <h2>Rule-based review</h2>
          <p>The risk checker flags different buyer/payer names, missing invoice IDs, missing delivery references, and incomplete core fields. A payer name mismatch can have legitimate explanations and alone is not proof of fraud. Use original records and your own judgment.</p>
        </section>
      </div>`;
  }

  function renderPage(page) {
    currentPage = pageLabels[page] ? page : "dashboard";

    document.querySelectorAll("[data-page]").forEach((item) => {
      item.classList.toggle(
        "active",
        item.dataset.page === currentPage &&
        item.classList.contains("nav-item")
      );
    });

    document.getElementById("currentPageLabel").textContent =
      pageLabels[currentPage];

    if (currentPage === "dashboard") {
      main.innerHTML = renderDashboard();
    }

    if (currentPage === "transactions") {
      main.innerHTML = showTransactionForm
        ? renderTransactionPage()
        : renderTransactions();
    }

    if (currentPage === "vault") {
      main.innerHTML = renderVault();
      renderVaultRows();
    }

    if (currentPage === "risk") {
      main.innerHTML = renderRisk();
    }

    if (currentPage === "dossier") {
      main.innerHTML = renderDossier();
    }

    if (currentPage === "settings") {
      main.innerHTML = renderSettings();
    }

    main.focus({ preventScroll: true });

    document.getElementById("sidebar").classList.remove("open");

    document.getElementById("menuToggle").setAttribute(
      "aria-expanded",
      "false"
    );
  }

  function showFormAlert(message, kind) {
    const alert = document.getElementById("formAlert");

    if (!alert) return;

    alert.textContent = message;
    alert.className = `inline-alert visible alert-${kind}`;
  }

  async function handleAddTransaction(form) {
    const formData = new FormData(form);

    const record = {
      utr: String(formData.get("utr") || "").trim(),
      invoiceId: String(formData.get("invoiceId") || "").trim(),
      buyer: String(formData.get("buyer") || "").trim(),
      payer: String(formData.get("payer") || "").trim(),
      amount: Number(formData.get("amount")),
      date: String(formData.get("date") || ""),
      description: String(formData.get("description") || "").trim(),
      deliveryStatus: String(formData.get("deliveryStatus") || ""),
      deliveryEvidence: String(formData.get("deliveryEvidence") || "").trim(),
      createdAt: new Date().toISOString(),
      fingerprint: null,
      demo: false
    };

    if (
      !record.utr ||
      !record.buyer ||
      !record.payer ||
      !record.date ||
      !record.description ||
      !record.deliveryStatus ||
      !Number.isFinite(record.amount)
    ) {
      showFormAlert(
        "Complete all required fields before saving the transaction.",
        "error"
      );
      return;
    }

    if (record.amount <= 0) {
      showFormAlert(
        "Enter a transaction amount greater than ₹0.",
        "error"
      );
      return;
    }

    if (records.some(
      (item) =>
        item.utr.trim().toLocaleLowerCase() ===
        record.utr.toLocaleLowerCase()
    )) {
      showFormAlert(
        "That UTR / transaction reference is already in this demo dataset. Use a unique reference.",
        "error"
      );
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Saving...";
    }

    try {
      const response = await fetch(`${API_BASE}/api/records`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(record)
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          payload.error || "Could not save the transaction."
        );
      }

      records.unshift(payload);

      const nameMismatch = !samePerson(
        payload.buyer,
        payload.payer
      );

      const savedMessage =
        "Transaction saved to the LienGuard database.";

      notify(
        nameMismatch
          ? `${savedMessage} Buyer/payer names differ; review manually. A mismatch alone does not prove fraud.`
          : savedMessage,
        nameMismatch ? "warning" : "success"
      );

      showTransactionForm = false;
      renderPage("transactions");

    } catch (error) {
      console.error(
        "LienGuard could not save the transaction:",
        error
      );

      showFormAlert(
        error.message || "Could not save the transaction. Please try again.",
        "error"
      );

    } finally {
      if (submitButton && submitButton.isConnected) {
        submitButton.disabled = false;
        submitButton.innerHTML =
          `${icon("plus")} Save transaction`;
      }
    }
  }

  async function fingerprintRecord(id) {
    const record = recordById(id);

    if (!record) {
      notify("That transaction could not be found.", "error");
      return;
    }

    try {
      const digest = await fingerprintFor(record);

      if (!digest) {
        notify(
          "SHA-256 requires the browser Web Crypto API. Try a secure context such as localhost in Live Server.",
          "error"
        );
        return;
      }

      let lastVerification;

      if (!record.fingerprint) {
        lastVerification = "baseline";
      } else if (digest === record.fingerprint) {
        lastVerification = "verified";
      } else {
        lastVerification = "changed";
      }

      if (!memoryOnly && !record.demo) {
        const response = await fetch(
          `${API_BASE}/api/records/${encodeURIComponent(record.id)}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              fingerprint:
                lastVerification === "baseline"
                  ? digest
                  : record.fingerprint,
              lastVerification
            })
          }
        );

        const payload = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            payload.error || "Could not save fingerprint metadata."
          );
        }

        const index = records.findIndex(
          (item) => String(item.id) === String(record.id)
        );

        if (index >= 0) {
          records[index] = payload;
        }

      } else {
        record.fingerprint = digest;
        record.lastVerification = lastVerification;
      }

      if (lastVerification === "verified") {
        notify(
          "Fingerprint matches the saved SQLite baseline. This does not prove record authenticity.",
          "success"
        );
      } else if (lastVerification === "changed") {
        notify(
          "Fingerprint mismatch: current record differs from the saved SQLite fingerprint.",
          "error"
        );
      } else {
        notify(
          "SHA-256 fingerprint created and saved to SQLite.",
          "success"
        );
      }

      renderPage(currentPage);

    } catch (error) {
      console.error(
        "LienGuard fingerprint calculation failed:",
        error
      );

      notify(
        error.message || "Could not save the fingerprint. Please try again.",
        "error"
      );
    }
  }

  function reportHtml(record) {
    const fields = reportFields(record).map(([label, value]) =>
      `<div class="item">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>`
    ).join("");

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>LienGuard transaction summary — ${escapeHtml(record.utr)}</title>

<style>
* {
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  color: #1c2940;
  max-width: 850px;
  margin: 40px auto;
  padding: 0 28px;
  font-size: 13px;
}

.brand {
  color: #3569ed;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
}

h1 {
  font-size: 23px;
  margin: 25px 0 6px;
}

.lead {
  color: #68758a;
  line-height: 1.6;
  margin: 0 0 25px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 35px;
}

.item {
  border-top: 1px solid #e8ebf0;
  padding: 13px 0;
}

.item span {
  display: block;
  color: #7a8495;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: .5px;
  margin-bottom: 6px;
}

.item strong {
  font-weight: 600;
  overflow-wrap: anywhere;
}

.note {
  margin-top: 24px;
  padding: 13px;
  background: #f6f7f9;
  color: #626e80;
  font-size: 11px;
  line-height: 1.6;
}

@media print {
  body {
    margin: 0 auto;
    padding: 0;
  }

  .no-print {
    display: none;
  }
}

@media(max-width:600px) {
  .grid {
    grid-template-columns: 1fr;
  }

  body {
    margin: 20px auto;
    padding: 0 16px;
  }
}
</style>
</head>

<body>
<div class="brand">LIENGUARD · DEMO REPORT</div>

<h1>Transaction evidence summary</h1>

<p class="lead">
Factual summary of information entered in the LienGuard demo.
Confirm all details against original source records.
</p>

<div class="grid">${fields}</div>

<div class="note">
This report contains user-provided information and is generated locally.
It is not legally certified evidence, does not verify the underlying transaction, and does not guarantee an account unfreeze or any other outcome.
</div>

<p class="no-print">
<button onclick="window.print()">Print / save as PDF</button>
</p>

</body>
</html>`;
  }

  function openPrintableReport() {
    const record = recordById(
      document.getElementById("dossierSelect")?.value ||
      selectedDossierId
    );

    if (!record) {
      notify(
        "Select a transaction before generating a report.",
        "warning"
      );
      return;
    }

    const reportWindow = window.open("", "_blank");

    if (!reportWindow) {
      notify(
        "The printable report was blocked. Allow pop-ups for this page and try again.",
        "error"
      );
      return;
    }

    reportWindow.document.open();
    reportWindow.document.write(reportHtml(record));
    reportWindow.document.close();
    reportWindow.focus();
  }

  function exportData() {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            exportedAt: new Date().toISOString(),
            note: "LienGuard local demo export; not certified evidence.",
            records
          },
          null,
          2
        )
      ],
      {
        type: "application/json"
      }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "lienguard-demo-records.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    notify("JSON backup downloaded.", "success");
  }

  async function resetSampleData() {
    await readRecords();

    notify(
      memoryOnly
        ? "Could not reload SQLite records. Session fallback data remains visible."
        : "SQLite records reloaded.",
      memoryOnly ? "warning" : "success"
    );

    renderPage(currentPage);
  }

  document.querySelectorAll(".nav-icon").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });

  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });

  renderPage("dashboard");

  readRecords().then(() => {
    renderPage("dashboard");
  });

  document.addEventListener("click", (event) => {
    const pageTarget = event.target.closest("[data-page]");

    if (pageTarget) {
      event.preventDefault();

      if (pageTarget.dataset.page === "transactions") {
        showTransactionForm = false;
      }

      renderPage(pageTarget.dataset.page);
      return;
    }

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const { action, id } = button.dataset;

    if (action === "view-vault") {
      vaultQuery = "";
      renderPage("vault");

      window.setTimeout(() => {
        const search = document.getElementById("vaultSearch");

        if (search) {
          search.value = recordById(id)?.utr || "";
        }

        vaultQuery = recordById(id)?.utr || "";
        renderVaultRows();
      }, 0);
    }

    if (action === "show-add-form") {
      showTransactionForm = true;
      renderPage("transactions");
    }

    if (action === "show-transactions") {
      showTransactionForm = false;
      renderPage("transactions");
    }

    if (action === "clear-search") {
      vaultQuery = "";

      const search = document.getElementById("vaultSearch");

      if (search) {
        search.value = "";
      }

      renderVaultRows();
    }

    if (action === "fingerprint") {
      fingerprintRecord(id);
    }

    if (action === "print-report") {
      openPrintableReport();
    }

    if (action === "export-data") {
      exportData();
    }

    if (action === "reset-data") {
      resetSampleData();
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "vaultSearch") {
      vaultQuery = event.target.value;
      renderVaultRows();
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "dossierSelect") {
      selectedDossierId = event.target.value;

      const preview = document.getElementById("dossierPreview");

      if (preview) {
        preview.innerHTML = renderDossierPreview();
      }
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "transactionForm") {
      event.preventDefault();
      handleAddTransaction(event.target);
    }
  });

  document.addEventListener("reset", (event) => {
    if (event.target.id === "transactionForm") {
      const alert = document.getElementById("formAlert");

      if (alert) {
        alert.className = "inline-alert";
      }
    }
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    const sidebar = document.getElementById("sidebar");
    const isOpen = sidebar.classList.toggle("open");

    document.getElementById("menuToggle").setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  // Integration seam: keep all service calls behind an adapter when a backend is added.
  // Cognito auth, API Gateway/Lambda, DynamoDB, and S3 Object Lock are not connected in this demo.

  window.LienGuard = Object.freeze({
    getRecords: () => records.map((record) => ({ ...record })),
    storageKey: STORAGE_KEY
  });

})();