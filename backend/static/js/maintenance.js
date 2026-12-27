const VEHICLE_API = "/api/vehicles/";
const MAINTENANCE_API = "/api/maintenance/";

let vehicles = [];
let maintenanceRecords = [];

// Get today's date in local time
function getToday() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Get CSRF token
function getCSRFToken() {
  const token = document.querySelector("[name=csrfmiddlewaretoken]");

  return token ? token.value : "";
}

// Read API response
async function fetchData(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.results || [];
}

// Load vehicles into dropdown
async function loadVehicles() {
  try {
    vehicles = await fetchData(VEHICLE_API);

    const vehicleSelect = document.getElementById("vehicle");

    vehicleSelect.innerHTML = '<option value="">Select Vehicle</option>';

    vehicles.forEach((vehicle) => {
      const option = document.createElement("option");

      option.value = vehicle.id;
      option.textContent = `${vehicle.vehicle_id} - ${vehicle.vehicle_name}`;

      vehicleSelect.appendChild(option);
    });
  } catch (error) {
    console.error("Vehicle loading error:", error);
    showMessage("Unable to load vehicles.", true);
  }
}

// Check whether maintenance is completed
function isCompleted(record) {
  return (
    String(record.status).toLowerCase() === "completed" ||
    Boolean(record.completed_date)
  );
}

// Check whether maintenance is overdue
function isOverdue(record) {
  return (
    !isCompleted(record) &&
    record.scheduled_date &&
    record.scheduled_date < getToday()
  );
}

// Load maintenance records
async function loadMaintenance() {
  try {
    maintenanceRecords = await fetchData(MAINTENANCE_API);

    updateSummary();
    displayMaintenanceRecords();
  } catch (error) {
    console.error("Maintenance loading error:", error);
    showMessage("Unable to load maintenance records.", true);
  }
}

// Update summary cards
function updateSummary() {
  const total = maintenanceRecords.length;

  const completed = maintenanceRecords.filter((record) =>
    isCompleted(record),
  ).length;

  const scheduled = maintenanceRecords.filter(
    (record) => !isCompleted(record) && !isOverdue(record),
  ).length;

  const overdue = maintenanceRecords.filter((record) =>
    isOverdue(record),
  ).length;

  document.getElementById("total-records").textContent = total;

  document.getElementById("scheduled-records").textContent = scheduled;

  document.getElementById("completed-records").textContent = completed;

  document.getElementById("overdue-records").textContent = overdue;
}

// Display maintenance records in table
function displayMaintenanceRecords() {
  const tableBody = document.getElementById("maintenance-table-body");

  tableBody.innerHTML = "";

  if (maintenanceRecords.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="7">No maintenance records found.</td>
      </tr>
    `;

    return;
  }

  maintenanceRecords.forEach((record) => {
    const row = document.createElement("tr");

    const status = isCompleted(record)
      ? "Completed"
      : isOverdue(record)
        ? "Overdue"
        : "Scheduled";

    const values = [
      record.vehicle_id,
      record.vehicle_name,
      record.scheduled_date,
      record.completed_date || "-",
      status,
      record.service_notes || "-",
    ];

    values.forEach((value, index) => {
      const cell = document.createElement("td");

      // Colored status badge
      if (index === 4) {
        const badge = document.createElement("span");

        badge.textContent = value;

        badge.className = `maintenance-badge ${status.toLowerCase()}`;

        cell.appendChild(badge);
      } else {
        cell.textContent = value;
      }

      row.appendChild(cell);
    });

    // Action column
    const actionCell = document.createElement("td");

    if (isCompleted(record)) {
      const completedBadge = document.createElement("span");

      completedBadge.className = "maintenance-done";
      completedBadge.textContent = "✓ Completed";

      actionCell.appendChild(completedBadge);
    } else {
      const button = document.createElement("button");

      button.textContent = "Mark Completed";
      button.type = "button";
      button.className = "maintenance-action-btn";

      button.addEventListener("click", () => {
        completeMaintenance(record.id);
      });

      actionCell.appendChild(button);
    }

    row.appendChild(actionCell);
    tableBody.appendChild(row);
  });
}

// Show success or error message
function showMessage(message, isError = false) {
  const messageElement = document.getElementById("maintenance-message");

  if (!messageElement) return;

  messageElement.textContent = message;
  messageElement.style.color = isError ? "#f87171" : "#4ade80";
}

// Save new maintenance record
async function saveMaintenance(event) {
  event.preventDefault();

  const form = document.getElementById("maintenance-form");

  const vehicle = document.getElementById("vehicle").value;

  const scheduledDate = document.getElementById("scheduled-date").value;

  const completedDate = document.getElementById("completed-date").value;

  const status = document.getElementById("maintenance-status").value;

  const serviceNotes = document.getElementById("service-notes").value;

  const payload = {
    vehicle: Number(vehicle),
    scheduled_date: scheduledDate,
    completed_date: completedDate || null,
    status: status,
    service_notes: serviceNotes,
  };

  if (status === "Completed" && !completedDate) {
    showMessage("Please enter the completed date.", true);
    return;
  }

  if (status === "Scheduled" && completedDate) {
    showMessage("Leave completed date empty for scheduled maintenance.", true);
    return;
  }

  try {
    const response = await fetch(MAINTENANCE_API, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCSRFToken(),
      },

      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();

      console.error("Save error:", errorData);

      throw new Error(JSON.stringify(errorData));
    }

    showMessage("Maintenance record saved successfully!");

    form.reset();

    await loadMaintenance();
  } catch (error) {
    console.error("Save maintenance error:", error);
    showMessage("Failed to save: " + error.message, true);
  }
}

// Mark existing maintenance as completed
async function completeMaintenance(recordId) {
  const confirmed = confirm("Mark this maintenance as completed?");

  if (!confirmed) return;

  try {
    const response = await fetch(`${MAINTENANCE_API}${recordId}/`, {
      method: "PATCH",

      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCSRFToken(),
      },

      body: JSON.stringify({
        status: "Completed",
        completed_date: getToday(),
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();

      throw new Error(JSON.stringify(errorData));
    }

    showMessage("Maintenance completed successfully!");

    await loadMaintenance();
  } catch (error) {
    console.error("Update error:", error);
    showMessage("Update failed: " + error.message, true);
  }
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  loadVehicles();
  loadMaintenance();

  const form = document.getElementById("maintenance-form");

  if (form) {
    form.addEventListener("submit", saveMaintenance);
  }
});
