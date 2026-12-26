// =====================================
// SafeHaul AI - Vehicle Management
// Django REST API Integration
// =====================================

const API_URL = "/api/vehicles/";

// HTML elements
const form = document.getElementById("vehicleForm");
const tableBody = document.getElementById("vehicle-table-body");

const searchInput = document.getElementById("search-vehicle");
const statusFilter = document.getElementById("status-filter");
const riskFilter = document.getElementById("risk-filter");

const idInput = document.getElementById("vehicle-id");
const nameInput = document.getElementById("vehicle-name");
const statusInput = document.getElementById("status");

const speedInput = document.getElementById("speed");
const mileageInput = document.getElementById("mileage");
const brakingInput = document.getElementById("braking");

const lastDateInput = document.getElementById("last-maintenance-date");

const nextDateInput = document.getElementById("next-maintenance-date");

const formTitle = document.getElementById("form-title");
const submitButton = document.getElementById("save-btn");
const cancelButton = document.getElementById("cancel-btn");

let vehicles = [];
let editingId = null;

// =====================================
// Get Django CSRF Token
// =====================================

function getCSRFToken() {
  return document.querySelector('[name="csrfmiddlewaretoken"]')?.value || "";
}

// =====================================
// API Request Function
// =====================================

async function apiRequest(url, method = "GET", data = null) {
  const options = {
    method: method,
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken(),
    },
    credentials: "same-origin",
  };

  if (data !== null) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    const error = await response.text();
    console.error("API Error:", error);

    throw new Error(`Request failed. Status: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return await response.json();
}

// =====================================
// Load Vehicles from Django Database
// =====================================

async function loadVehicles() {
  try {
    const data = await apiRequest(API_URL);

    vehicles = Array.isArray(data) ? data : data.results || [];

    displayVehicles();
  } catch (error) {
    console.error(error);

    tableBody.innerHTML = `
      <tr>
        <td colspan="11">
          Unable to load vehicles. Check Django server.
        </td>
      </tr>
    `;
  }
}

// =====================================
// Format Maintenance Date
// =====================================

function formatDate(date) {
  if (!date) return "N/A";

  const parts = date.split("-");

  if (parts.length !== 3) return date;

  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

// =====================================
// Display Vehicles
// =====================================

function displayVehicles() {
  tableBody.innerHTML = "";

  const search = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const risk = riskFilter.value;

  const filteredVehicles = vehicles.filter(function (vehicle) {
    const id = String(vehicle.vehicle_id).toLowerCase();
    const name = String(vehicle.vehicle_name).toLowerCase();

    const matchesSearch = id.includes(search) || name.includes(search);

    const matchesStatus = status === "All" || vehicle.status === status;

    const matchesRisk = risk === "All" || vehicle.risk_level === risk;

    return matchesSearch && matchesStatus && matchesRisk;
  });

  if (filteredVehicles.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="11">No vehicles found.</td>
      </tr>
    `;

    return;
  }

  filteredVehicles.forEach(function (vehicle) {
    const row = tableBody.insertRow();

    // Vehicle ID and Name
    row.insertCell().textContent = vehicle.vehicle_id;
    row.insertCell().textContent = vehicle.vehicle_name;

    // Status
    const statusCell = row.insertCell();
    const statusBadge = document.createElement("span");

    statusBadge.textContent = vehicle.status;

    statusBadge.className =
      vehicle.status === "Active" ? "status-active" : "status-maintenance";

    statusCell.appendChild(statusBadge);

    // Driving Information
    row.insertCell().textContent = vehicle.speed ?? 0;
    row.insertCell().textContent = vehicle.mileage ?? 0;
    row.insertCell().textContent = vehicle.braking ?? 0;

    // Risk Score
    row.insertCell().textContent = vehicle.risk_score ?? 0;

    // Risk Level
    const riskCell = row.insertCell();
    const riskBadge = document.createElement("span");

    riskBadge.textContent = vehicle.risk_level || "N/A";

    riskBadge.className =
      "risk-" + String(vehicle.risk_level || "").toLowerCase();

    riskCell.appendChild(riskBadge);

    // Maintenance Dates
    row.insertCell().textContent = formatDate(vehicle.last_maintenance_date);

    row.insertCell().textContent = formatDate(vehicle.next_maintenance_date);

    // Actions
    const actionCell = row.insertCell();

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";

    editButton.addEventListener("click", function () {
      editVehicle(vehicle);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
      deleteVehicle(vehicle);
    });

    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);
  });
}

// =====================================
// Add or Update Vehicle
// =====================================

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const vehicle = {
    vehicle_id: idInput.value.trim(),
    vehicle_name: nameInput.value.trim(),
    status: statusInput.value,
    speed: Number(speedInput.value),
    mileage: Number(mileageInput.value),
    braking: Number(brakingInput.value),

    last_maintenance_date: lastDateInput.value || null,
    next_maintenance_date: nextDateInput.value || null,
  };

  // Validate vehicle details
  if (!vehicle.vehicle_id || !vehicle.vehicle_name) {
    alert("Enter valid vehicle details.");
    return;
  }

  // Validate driving information
  if (
    speedInput.value === "" ||
    mileageInput.value === "" ||
    brakingInput.value === "" ||
    !Number.isFinite(vehicle.speed) ||
    !Number.isFinite(vehicle.mileage) ||
    !Number.isInteger(vehicle.braking) ||
    vehicle.speed < 0 ||
    vehicle.mileage < 0 ||
    vehicle.braking < 0
  ) {
    alert("Enter valid driving information.");
    return;
  }

  // Validate maintenance dates
  if (
    vehicle.last_maintenance_date &&
    vehicle.next_maintenance_date &&
    vehicle.next_maintenance_date < vehicle.last_maintenance_date
  ) {
    alert("Next maintenance date cannot be before last maintenance date.");
    return;
  }

  const wasEditing = editingId !== null;

  submitButton.disabled = true;

  try {
    if (wasEditing) {
      // Update existing vehicle
      await apiRequest(`${API_URL}${editingId}/`, "PUT", vehicle);
    } else {
      // Create new vehicle
      await apiRequest(API_URL, "POST", vehicle);
    }

    resetForm();
    await loadVehicles();

    alert(
      wasEditing
        ? "Vehicle updated successfully!"
        : "Vehicle added successfully!",
    );
  } catch (error) {
    console.error(error);
    alert("Unable to save vehicle. Check the Django terminal.");
  } finally {
    submitButton.disabled = false;
  }
});

// =====================================
// Edit Vehicle
// =====================================

function editVehicle(vehicle) {
  editingId = vehicle.id;

  idInput.value = vehicle.vehicle_id;
  idInput.readOnly = true;

  nameInput.value = vehicle.vehicle_name;
  statusInput.value = vehicle.status;

  speedInput.value = vehicle.speed ?? "";
  mileageInput.value = vehicle.mileage ?? "";
  brakingInput.value = vehicle.braking ?? "";

  lastDateInput.value = vehicle.last_maintenance_date || "";

  nextDateInput.value = vehicle.next_maintenance_date || "";

  formTitle.textContent = "Edit Vehicle";
  submitButton.textContent = "Update Vehicle";

  cancelButton.style.display = "inline-block";

  form.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

// =====================================
// Reset Form
// =====================================

function resetForm() {
  form.reset();

  editingId = null;
  idInput.readOnly = false;

  formTitle.textContent = "Add New Vehicle";
  submitButton.textContent = "Add Vehicle";

  cancelButton.style.display = "none";
}

cancelButton.addEventListener("click", resetForm);

// =====================================
// Delete Vehicle
// =====================================

async function deleteVehicle(vehicle) {
  const confirmed = confirm(
    `Are you sure you want to delete ${vehicle.vehicle_name}?`,
  );

  if (!confirmed) return;

  try {
    await apiRequest(`${API_URL}${vehicle.id}/`, "DELETE");

    if (editingId === vehicle.id) {
      resetForm();
    }

    await loadVehicles();

    alert("Vehicle deleted successfully!");
  } catch (error) {
    console.error(error);
    alert("Unable to delete vehicle.");
  }
}

// =====================================
// Search and Filter
// =====================================

searchInput.addEventListener("input", displayVehicles);

statusFilter.addEventListener("change", displayVehicles);

riskFilter.addEventListener("change", displayVehicles);

// =====================================
// Initial Page Load
// =====================================

loadVehicles();
