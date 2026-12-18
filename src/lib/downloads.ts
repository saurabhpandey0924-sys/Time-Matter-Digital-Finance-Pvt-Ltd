import type { CustomerDocument, LoanApplication } from "./types";
import { formatINR } from "./finance";

function triggerBrowserDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Downloads the exact uploaded file if present, or generates a verified dossier document receipt. */
export function downloadCustomerDocument(
  doc: CustomerDocument,
  app?: LoanApplication
) {
  if (doc.dataUrl) {
    fetch(doc.dataUrl)
      .then((res) => res.blob())
      .then((blob) => triggerBrowserDownload(blob, doc.fileName))
      .catch(() => {
        const fallback = new Blob([doc.dataUrl ?? ""], { type: "text/plain" });
        triggerBrowserDownload(fallback, doc.fileName);
      });
    return;
  }

  const salaryDetails = doc.salaryMeta
    ? `
      <h3>Extracted Salary Receipt Breakdown</h3>
      <table>
        <tr><th>Employer</th><td>${doc.salaryMeta.employerName}</td></tr>
        <tr><th>Pay Period</th><td>${doc.salaryMeta.payMonth}</td></tr>
        <tr><th>Gross Salary</th><td>${formatINR(doc.salaryMeta.grossSalary)}</td></tr>
        <tr><th>Deductions</th><td>${formatINR(doc.salaryMeta.deductions)}</td></tr>
        <tr><th>Net Take-Home</th><td><strong>${formatINR(doc.salaryMeta.netSalary)}</strong></td></tr>
      </table>`
    : "";

  const htmlReceipt = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${doc.fileName} - Time Matter Digital Finance Pvt. Ltd.</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #0f172a; padding: 32px; }
  .sheet { max-width: 720px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 28px; }
  .head { display: flex; justify-content: space-between; border-bottom: 2px solid #0b132b; padding-bottom: 16px; margin-bottom: 20px; }
  h1 { font-size: 18px; margin: 0; color: #0b132b; }
  .meta { font-size: 12px; color: #475569; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; }
  th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
  th { color: #475569; width: 38%; }
  .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #ecfdf5; color: #065f46; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="head">
      <div>
        <h1>Time Matter Digital Finance Pvt. Ltd.</h1>
        <div class="meta">Employee Verification Vault • Verified Document Record</div>
      </div>
      <span class="badge">${doc.verified ? "KYC Verified" : "Uploaded Copy"}</span>
    </div>
    <table>
      <tr><th>Document File</th><td>${doc.fileName}</td></tr>
      <tr><th>Document Type</th><td>${doc.docType.toUpperCase()}</td></tr>
      <tr><th>Customer Name</th><td>${app?.customerName ?? "Registered Applicant"}</td></tr>
      <tr><th>Application No</th><td>${app?.applicationNo ?? "Vault Record"}</td></tr>
      <tr><th>Masked PAN / Aadhaar</th><td>${doc.customerPanMasked} / ${app?.aadhaarMasked ?? "XXXX-XXXX-XXXX"}</td></tr>
      <tr><th>Uploaded At</th><td>${new Date(doc.uploadedAt).toLocaleString("en-IN")}</td></tr>
    </table>
    ${salaryDetails}
  </div>
</body>
</html>`;

  const safeName = doc.fileName.replace(/\.[^/.]+$/, "");
  const blob = new Blob([htmlReceipt], { type: "text/html;charset=utf-8" });
  triggerBrowserDownload(blob, `${safeName}_verified_copy.html`);
}

/** Downloads a full printable Customer Dossier containing KYC, EMI, and Salary Summary. */
export function downloadCustomerDossier(
  app: LoanApplication,
  docs: CustomerDocument[]
) {
  const docRows = docs
    .map(
      (d) =>
        `<tr>
          <td>${d.docType.replace("_", " ").toUpperCase()}</td>
          <td>${d.fileName}</td>
          <td>${d.salaryMeta ? `${d.salaryMeta.payMonth} • Net ${formatINR(d.salaryMeta.netSalary)}` : d.verified ? "Verified" : "Pending Review"}</td>
        </tr>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Dossier ${app.applicationNo}</title>
<style>
  body { font-family: system-ui, sans-serif; color: #0f172a; padding: 28px; background: #fff; }
  h1 { margin: 0 0 4px; font-size: 20px; color: #0b132b; }
  p { margin: 0 0 18px; color: #475569; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 22px; }
  th, td { border: 1px solid #cbd5e1; padding: 9px 12px; text-align: left; font-size: 13px; }
  th { background: #f1f5f9; }
</style>
</head>
<body>
  <h1>Time Matter Digital Finance Pvt. Ltd. — Customer Loan Dossier</h1>
  <p>Application No: <strong>${app.applicationNo}</strong> • Generated: ${new Date().toLocaleString("en-IN")}</p>
  <table>
    <tr><th>Customer Name</th><td>${app.customerName}</td><th>Phone / Email</th><td>${app.customerPhone} • ${app.customerEmail}</td></tr>
    <tr><th>PAN (Masked)</th><td>${app.panMasked}</td><th>Aadhaar (Masked)</th><td>${app.aadhaarMasked}</td></tr>
    <tr><th>Loan Category</th><td>${app.loanCategory.toUpperCase()}</td><th>Source</th><td>${app.source === "online" ? "Customer Online" : "Agent Entry"}</td></tr>
    <tr><th>Monthly Income</th><td>${formatINR(app.monthlyIncome)}</td><th>Existing EMIs</th><td>${formatINR(app.existingEmi)}</td></tr>
    <tr><th>Requested Amount</th><td>${formatINR(app.requestedAmount)}</td><th>Max Applicable</th><td>${formatINR(app.eligibleAmount)}</td></tr>
    <tr><th>Smart Rate & Tenure</th><td>${app.interestRate}% p.a. • ${app.tenureMonths} mos</td><th>Estimated EMI</th><td>${formatINR(app.estimatedEmi)} / mo</td></tr>
    <tr><th>Pipeline Status</th><td>${app.status.replace("_", " ").toUpperCase()}</td><th>Assigned Agent</th><td>${app.assignedAgentName}</td></tr>
  </table>
  <h3>Attached KYC & Salary Receipts (${docs.length})</h3>
  <table>
    <tr><th>Type</th><th>File</th><th>Extracted / Verification Notes</th></tr>
    ${docRows || "<tr><td colspan='3'>No documents attached yet.</td></tr>"}
  </table>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  triggerBrowserDownload(blob, `${app.applicationNo}_dossier.html`);
}

/** Exports filtered leads list to CSV for employee reporting. */
export function exportApplicationsCsv(apps: LoanApplication[]) {
  const headers = [
    "Application No",
    "Source",
    "Customer Name",
    "Phone",
    "Email",
    "City",
    "Loan Type",
    "Monthly Income",
    "Requested Amount",
    "Max Applicable",
    "Smart Rate (%)",
    "EMI",
    "PAN (Masked)",
    "Aadhaar (Masked)",
    "Status",
    "Assigned Agent",
    "Created At",
  ];

  const escapeCell = (val: string | number) =>
    `"${String(val).replace(/"/g, '""')}"`;

  const rows = apps.map((a) =>
    [
      a.applicationNo,
      a.source,
      a.customerName,
      a.customerPhone,
      a.customerEmail,
      a.city,
      a.loanCategory,
      a.monthlyIncome,
      a.requestedAmount,
      a.eligibleAmount,
      a.interestRate,
      a.estimatedEmi,
      a.panMasked,
      a.aadhaarMasked,
      a.status,
      a.assignedAgentName,
      a.createdAt,
    ]
      .map(escapeCell)
      .join(",")
  );

  const csvContent = [headers.map(escapeCell).join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  triggerBrowserDownload(
    blob,
    `timematter_applications_${new Date().toISOString().slice(0, 10)}.csv`
  );
}
