const recordsBody = document.getElementById("recordsBody");
const rowTemplate = document.getElementById("recordRowTemplate");
const depreciationResult = document.getElementById("depreciationResult");

function addRecord(type, assetId, details, date) {
  const row = rowTemplate.content.cloneNode(true);
  row.querySelector('[data-col="type"]').textContent = type;
  row.querySelector('[data-col="asset"]').textContent = assetId;
  row.querySelector('[data-col="details"]').textContent = details;
  row.querySelector('[data-col="date"]').textContent = date;
  recordsBody.prepend(row);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

document.getElementById("assetForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const assetId = formData.get("assetId");
  const assetName = formData.get("assetName");
  const purchaseCost = Number(formData.get("purchaseCost"));
  const lifeYears = Number(formData.get("lifeYears"));
  const salvageValue = Number(formData.get("salvageValue"));
  const method = formData.get("method");

  const depreciableAmount = Math.max(0, purchaseCost - salvageValue);
  let yearlyDepreciation = 0;

  if (method === "Straight Line") {
    yearlyDepreciation = depreciableAmount / lifeYears;
  } else {
    const rate = 2 / lifeYears;
    yearlyDepreciation = purchaseCost * rate;
  }

  depreciationResult.innerHTML = `
    <div><strong>${assetName}</strong> (${assetId}) created successfully.</div>
    <div class="success-pill">Estimated Year 1 depreciation: ${formatCurrency(yearlyDepreciation)}</div>
  `;

  addRecord(
    "Asset Creation",
    assetId,
    `${assetName} | ${method} depreciation configured`,
    new Date().toLocaleDateString()
  );

  event.currentTarget.reset();
});

document.getElementById("transferForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);

  addRecord(
    "Transfer",
    formData.get("assetId"),
    `${formData.get("fromLocation")} → ${formData.get("toLocation")} (Approved: ${formData.get("approvedBy")})`,
    formData.get("transferDate")
  );

  event.currentTarget.reset();
});

document.getElementById("amcForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);

  addRecord(
    "AMC",
    formData.get("assetId"),
    `${formData.get("vendor")} | ${formatCurrency(Number(formData.get("cost")))}`,
    `${formData.get("startDate")} to ${formData.get("endDate")}`
  );

  event.currentTarget.reset();
});

document.getElementById("maintenanceForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);

  addRecord(
    "Preventive Maintenance",
    formData.get("assetId"),
    `${formData.get("type")} (${formData.get("priority")}) - Tech: ${formData.get("technician")}`,
    formData.get("dueDate")
  );

  event.currentTarget.reset();
});
