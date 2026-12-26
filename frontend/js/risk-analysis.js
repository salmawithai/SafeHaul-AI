// Get HTML elements
const riskForm = document.getElementById("riskForm");
const vehicleDropdown = document.getElementById("vehicle-id");

const speedInput = document.getElementById("speed");
const mileageInput = document.getElementById("mileage");
const brakingInput = document.getElementById("braking");

const resultCard = document.getElementById("risk-result");

// Load latest vehicles from Local Storage
function getVehicles() {
  return JSON.parse(localStorage.getItem("vehicles") || "[]");
}

// Populate vehicle dropdown
function loadVehicles() {
  const vehicles = getVehicles();

  vehicleDropdown.innerHTML = '<option value="">Select Vehicle ID</option>';

  vehicles.forEach(function (vehicle) {
    const option = document.createElement("option");

    option.value = vehicle.id;
    option.textContent = vehicle.id + " - " + vehicle.name;

    vehicleDropdown.appendChild(option);
  });
}

// Automatically fill latest vehicle details
vehicleDropdown.addEventListener("change", function () {
  const vehicles = getVehicles();

  const selectedVehicle = vehicles.find(function (vehicle) {
    return String(vehicle.id) === vehicleDropdown.value;
  });

  if (selectedVehicle) {
    speedInput.value = selectedVehicle.speed ?? "";
    mileageInput.value = selectedVehicle.mileage ?? "";
    brakingInput.value = selectedVehicle.braking ?? "";
  } else {
    speedInput.value = "";
    mileageInput.value = "";
    brakingInput.value = "";
  }

  resultCard.hidden = true;
});

// Analyze vehicle risk
riskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const vehicleId = vehicleDropdown.value;

  if (!vehicleId) {
    alert("Please select a vehicle.");
    return;
  }

  if (
    speedInput.value === "" ||
    mileageInput.value === "" ||
    brakingInput.value === ""
  ) {
    alert("Please enter all vehicle information.");
    return;
  }

  const speed = Number(speedInput.value);
  const mileage = Number(mileageInput.value);
  const braking = Number(brakingInput.value);

  let score = 0;

  // Calculate risk score
  if (speed > 80) {
    score += 30;
  }

  if (mileage > 10000) {
    score += 20;
  }

  if (braking > 5) {
    score += 40;
  }

  // Determine risk level
  let riskLevel;

  if (score >= 60) {
    riskLevel = "High";
  } else if (score >= 30) {
    riskLevel = "Medium";
  } else {
    riskLevel = "Low";
  }

  // Display result
  document.getElementById("result-vehicle").textContent =
    "Vehicle ID: " + vehicleId;

  document.getElementById("result-score").textContent = "Risk Score: " + score;

  document.getElementById("result-level").textContent =
    "Risk Level: " + riskLevel;

  // Remove previous risk colours
  resultCard.classList.remove("low-risk", "medium-risk", "high-risk");

  if (riskLevel === "Low") {
    resultCard.classList.add("low-risk");
  } else if (riskLevel === "Medium") {
    resultCard.classList.add("medium-risk");
  } else {
    resultCard.classList.add("high-risk");
  }

  resultCard.hidden = false;
});

// Refresh vehicle list if edited in another tab
window.addEventListener("storage", function (event) {
  if (event.key === "vehicles") {
    loadVehicles();

    speedInput.value = "";
    mileageInput.value = "";
    brakingInput.value = "";

    resultCard.hidden = true;
  }
});

// Initial page load
loadVehicles();
