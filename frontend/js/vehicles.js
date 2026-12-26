const form = document.getElementById("vehicle-form");
const tableBody = document.getElementById("vehicle-table-body");

const searchInput = document.getElementById("vehicle-search");
const statusFilter = document.getElementById("status-filter");
const riskFilter = document.getElementById("risk-filter");

const idInput = document.getElementById("vehicle-id");
const nameInput = document.getElementById("vehicle-name");
const statusInput = document.getElementById("vehicle-status");
const riskInput = document.getElementById("risk-level");
const speedInput = document.getElementById("vehicle-speed");
const mileageInput = document.getElementById("vehicle-mileage");
const brakingInput = document.getElementById("vehicle-braking");

const formTitle = document.getElementById("form-title");
const submitButton = document.getElementById("submit-vehicle");
const cancelButton = document.getElementById("cancel-edit");

// Track which vehicle is being edited
let editingId = null;

const sampleVehicles = [
  {
    id: "VH001",
    name: "Tata Truck",
    status: "Active",
    risk: "Low",
    speed: 30,
    mileage: 1000,
    braking: 1,
  },
  {
    id: "VH002",
    name: "Ashok Leyland",
    status: "Active",
    risk: "Medium",
    speed: 90,
    mileage: 5000,
    braking: 1,
  },
  {
    id: "VH003",
    name: "Mahindra Truck",
    status: "Maintenance",
    risk: "High",
    speed: 90,
    mileage: 15000,
    braking: 8,
  },
];

// Load existing vehicles
const savedVehicles = localStorage.getItem("vehicles");
let vehicles;

if (savedVehicles === null) {
  vehicles = sampleVehicles;
  saveVehicles();
} else {
  vehicles = JSON.parse(savedVehicles);
}

// Save vehicles
function saveVehicles() {
  localStorage.setItem("vehicles", JSON.stringify(vehicles));
}

// Display vehicles
function displayVehicles() {
  tableBody.innerHTML = "";

  vehicles.forEach(function (vehicle) {
    const row = tableBody.insertRow();

    row.insertCell().textContent = vehicle.id;
    row.insertCell().textContent = vehicle.name;

    const statusCell = row.insertCell();
    const statusBadge = document.createElement("span");

    statusBadge.textContent = vehicle.status;
    statusBadge.className =
      vehicle.status === "Active" ? "status-active" : "status-maintenance";

    statusCell.appendChild(statusBadge);

    const riskCell = row.insertCell();
    const riskBadge = document.createElement("span");

    riskBadge.textContent = vehicle.risk;
    riskBadge.className = "risk-" + vehicle.risk.toLowerCase();

    riskCell.appendChild(riskBadge);

    const actionCell = row.insertCell();

    // Edit button
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";

    editButton.addEventListener("click", function () {
      editVehicle(vehicle.id);
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
      deleteVehicle(vehicle.id);
    });

    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);
  });

  filterVehicles();
}

// Add or update vehicle
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const vehicle = {
    id: idInput.value.trim(),
    name: nameInput.value.trim(),
    status: statusInput.value,
    risk: riskInput.value,
    speed: Number(speedInput.value),
    mileage: Number(mileageInput.value),
    braking: Number(brakingInput.value),
  };

  if (!vehicle.id || !vehicle.name) {
    alert("Enter valid vehicle details.");
    return;
  }

  if (
    speedInput.value === "" ||
    mileageInput.value === "" ||
    brakingInput.value === "" ||
    !Number.isFinite(vehicle.speed) ||
    vehicle.speed < 0 ||
    !Number.isFinite(vehicle.mileage) ||
    vehicle.mileage < 0 ||
    !Number.isInteger(vehicle.braking) ||
    vehicle.braking < 0
  ) {
    alert("Enter valid driving information.");
    return;
  }

  if (editingId !== null) {
    // Update existing vehicle
    const index = vehicles.findIndex(function (item) {
      return item.id === editingId;
    });

    if (index === -1) {
      alert("Vehicle not found.");
      resetForm();
      return;
    }

    vehicles[index] = vehicle;
  } else {
    // Prevent duplicate IDs
    const exists = vehicles.some(function (item) {
      return item.id.toLowerCase() === vehicle.id.toLowerCase();
    });

    if (exists) {
      alert("Vehicle ID already exists.");
      return;
    }

    vehicles.push(vehicle);
  }

  const wasEditing = editingId !== null;

  saveVehicles();
  resetForm();
  displayVehicles();

  alert(
    wasEditing
      ? "Vehicle updated successfully!"
      : "Vehicle added successfully!",
  );
});

// Load vehicle details into the form
function editVehicle(vehicleId) {
  const vehicle = vehicles.find(function (item) {
    return item.id === vehicleId;
  });

  if (!vehicle) return;

  editingId = vehicle.id;

  idInput.value = vehicle.id;
  idInput.readOnly = true;
  nameInput.value = vehicle.name;
  statusInput.value = vehicle.status;
  riskInput.value = vehicle.risk;
  speedInput.value = vehicle.speed ?? "";
  mileageInput.value = vehicle.mileage ?? "";
  brakingInput.value = vehicle.braking ?? "";

  formTitle.textContent = "Edit Vehicle";
  submitButton.textContent = "Update Vehicle";
  cancelButton.hidden = false;

  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Reset form to Add Vehicle mode
function resetForm() {
  form.reset();
  editingId = null;
  idInput.readOnly = false;
  formTitle.textContent = "Add Vehicle";
  submitButton.textContent = "Add Vehicle";
  cancelButton.hidden = true;
}

cancelButton.addEventListener("click", resetForm);

// Delete vehicle
function deleteVehicle(vehicleId) {
  const confirmed = confirm("Delete this vehicle?");

  if (!confirmed) return;

  vehicles = vehicles.filter(function (vehicle) {
    return vehicle.id !== vehicleId;
  });

  if (editingId === vehicleId) {
    resetForm();
  }

  saveVehicles();
  displayVehicles();
}

// Search and filter
function filterVehicles() {
  const search = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const risk = riskFilter.value;

  const rows = tableBody.querySelectorAll("tr");

  rows.forEach(function (row) {
    const id = row.cells[0].textContent.toLowerCase();
    const name = row.cells[1].textContent.toLowerCase();
    const rowStatus = row.cells[2].textContent.trim();
    const rowRisk = row.cells[3].textContent.trim();

    const matchesSearch = id.includes(search) || name.includes(search);
    const matchesStatus = !status || rowStatus === status;
    const matchesRisk = !risk || rowRisk === risk;

    row.style.display =
      matchesSearch && matchesStatus && matchesRisk ? "" : "none";
  });
}

searchInput.addEventListener("input", filterVehicles);
statusFilter.addEventListener("change", filterVehicles);
riskFilter.addEventListener("change", filterVehicles);

displayVehicles();
