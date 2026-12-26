// =====================================
// SafeHaul AI - Risk Analysis
// Django API Integration
// =====================================

const riskForm = document.getElementById("riskForm");
const vehicleDropdown = document.getElementById("vehicle-id");

const speedInput = document.getElementById("speed");
const mileageInput = document.getElementById("mileage");
const brakingInput = document.getElementById("braking");

const resultCard = document.getElementById("risk-result");
const placeholder = document.getElementById("risk-placeholder");

const resultVehicle = document.getElementById("result-vehicle");
const resultScore = document.getElementById("result-score");
const resultLevel = document.getElementById("result-level");

const progressFill = document.getElementById("risk-progress-fill");
const recommendation = document.getElementById("risk-recommendation");

const analyzeButton = riskForm.querySelector(".analyze-btn");

let vehicles = [];

// =====================================
// CSRF Token
// =====================================

function getCSRFToken() {
  return document.querySelector('[name="csrfmiddlewaretoken"]')?.value || "";
}

// =====================================
// Reset Result
// =====================================

function resetResult() {
  resultCard.hidden = true;
  placeholder.hidden = false;
  progressFill.style.width = "0%";
}

// =====================================
// Load Vehicles
// =====================================

async function loadVehicles() {
  try {
    vehicleDropdown.disabled = true;

    vehicleDropdown.innerHTML = '<option value="">Loading vehicles...</option>';

    const response = await fetch("/api/vehicles/", {
      credentials: "same-origin",
    });

    if (!response.ok) {
      throw new Error("Unable to load vehicles.");
    }

    const data = await response.json();

    vehicles = Array.isArray(data) ? data : data.results || [];

    vehicleDropdown.innerHTML =
      '<option value="">-- Select Vehicle --</option>';

    vehicles.forEach(function (vehicle) {
      const option = document.createElement("option");

      option.value = vehicle.vehicle_id;

      option.textContent = vehicle.vehicle_id + " - " + vehicle.vehicle_name;

      vehicleDropdown.appendChild(option);
    });

    if (vehicles.length === 0) {
      vehicleDropdown.innerHTML =
        '<option value="">No vehicles available</option>';
    }
  } catch (error) {
    console.error("Vehicle loading error:", error);

    vehicleDropdown.innerHTML =
      '<option value="">Unable to load vehicles</option>';

    alert("Unable to load vehicles. Check Django server.");
  } finally {
    vehicleDropdown.disabled = vehicles.length === 0;
  }
}

// =====================================
// Auto-fill Vehicle Information
// =====================================

vehicleDropdown.addEventListener("change", function () {
  const selectedVehicle = vehicles.find(function (vehicle) {
    return vehicle.vehicle_id === vehicleDropdown.value;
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

  resetResult();
});

// =====================================
// Hide Old Result When Inputs Change
// =====================================

[speedInput, mileageInput, brakingInput].forEach(function (input) {
  input.addEventListener("input", resetResult);
});

// =====================================
// Display Risk Result
// =====================================

function displayRiskResult(vehicle) {
  const score = Number(vehicle.risk_score);
  const riskLevel = vehicle.risk_level;

  resultVehicle.textContent = vehicle.vehicle_id + " - " + vehicle.vehicle_name;

  resultScore.textContent = score + " / 100";

  resultLevel.textContent = "Risk Level: " + riskLevel;

  resultCard.classList.remove("low-risk", "medium-risk", "high-risk");

  if (riskLevel === "Low") {
    resultCard.classList.add("low-risk");

    recommendation.textContent =
      "Vehicle risk is low. Continue regular maintenance " +
      "and safe driving practices.";
  } else if (riskLevel === "Medium") {
    resultCard.classList.add("medium-risk");

    recommendation.textContent =
      "Monitor driving behaviour, maintain safe speed " +
      "and review harsh braking events.";
  } else if (riskLevel === "High") {
    resultCard.classList.add("high-risk");

    recommendation.textContent =
      "High risk detected. Review driving behaviour " +
      "and arrange a vehicle safety inspection.";
  } else {
    recommendation.textContent =
      "Review the vehicle information and risk classification.";
  }

  placeholder.hidden = true;
  resultCard.hidden = false;

  // Animate progress bar
  const percentage = Math.max(0, Math.min(100, score));

  requestAnimationFrame(function () {
    progressFill.style.width = percentage + "%";
  });
}

// =====================================
// Analyze Risk
// =====================================

riskForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const vehicleId = vehicleDropdown.value;

  if (!vehicleId) {
    alert("Please select a vehicle.");
    return;
  }

  const selectedVehicle = vehicles.find(function (vehicle) {
    return vehicle.vehicle_id === vehicleId;
  });

  if (!selectedVehicle) {
    alert("Vehicle not found.");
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

  if (
    !Number.isFinite(speed) ||
    !Number.isFinite(mileage) ||
    !Number.isInteger(braking) ||
    speed < 0 ||
    mileage < 0 ||
    braking < 0
  ) {
    alert("Please enter valid driving information.");
    return;
  }

  analyzeButton.disabled = true;
  analyzeButton.textContent = "Analyzing...";

  resetResult();

  try {
    const response = await fetch(`/api/vehicles/${selectedVehicle.id}/`, {
      method: "PATCH",

      credentials: "same-origin",

      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCSRFToken(),
      },

      body: JSON.stringify({
        speed: speed,
        mileage: mileage,
        braking: braking,
      }),
    });

    if (!response.ok) {
      const error = await response.text();

      console.error("Django API error:", error);

      throw new Error("Unable to analyze risk.");
    }

    const updatedVehicle = await response.json();

    // Update local vehicle data
    vehicles = vehicles.map(function (vehicle) {
      return vehicle.id === updatedVehicle.id ? updatedVehicle : vehicle;
    });

    displayRiskResult(updatedVehicle);
  } catch (error) {
    console.error("Risk analysis error:", error);

    alert("Unable to analyze risk. Check Django terminal.");
  } finally {
    analyzeButton.disabled = false;
    analyzeButton.textContent = "Analyze Risk";
  }
});

// =====================================
// Initial Page Load
// =====================================

loadVehicles();
