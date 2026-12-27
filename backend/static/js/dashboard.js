let riskChart = null;

async function loadDashboard() {
  const errorElement = document.getElementById("dashboard-error");

  try {
    // Fetch vehicles and maintenance records
    const [vehicleResponse, maintenanceResponse] = await Promise.all([
      fetch("/api/vehicles/"),
      fetch("/api/maintenance/"),
    ]);

    if (!vehicleResponse.ok || !maintenanceResponse.ok) {
      throw new Error("Unable to load dashboard data");
    }

    const vehicles = await vehicleResponse.json();
    const maintenanceRecords = await maintenanceResponse.json();

    errorElement.textContent = "";

    // Total vehicles
    const total = vehicles.length;

    // Active vehicles
    const active = vehicles.filter(
      (vehicle) => vehicle.status === "Active",
    ).length;

    // Risk distribution
    const lowRisk = vehicles.filter(
      (vehicle) => vehicle.risk_level === "Low",
    ).length;

    const mediumRisk = vehicles.filter(
      (vehicle) => vehicle.risk_level === "Medium",
    ).length;

    const highRisk = vehicles.filter(
      (vehicle) => vehicle.risk_level === "High",
    ).length;

    // Calculate average fleet risk score
    const totalRiskScore = vehicles.reduce(
      (sum, vehicle) => sum + Number(vehicle.risk_score),
      0,
    );

    const averageRisk = total > 0 ? totalRiskScore / total : 0;

    // Today's local date
    const today = new Date();

    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    // Filter pending maintenance that is due or overdue
    const dueRecords = maintenanceRecords.filter((record) => {
      const status = String(record.status || "")
        .trim()
        .toLowerCase();

      // Exclude completed maintenance
      if (status === "completed" || record.completed_date) {
        return false;
      }

      return record.scheduled_date && record.scheduled_date <= todayString;
    });

    // Get unique vehicles with due maintenance
    const dueVehicles = [];

    vehicles.forEach((vehicle) => {
      const matchingRecords = dueRecords.filter(
        (record) => String(record.vehicle) === String(vehicle.id),
      );

      if (matchingRecords.length > 0) {
        // Select the earliest pending maintenance date
        const nextDate = matchingRecords
          .map((record) => record.scheduled_date)
          .sort()[0];

        dueVehicles.push({
          ...vehicle,
          next_maintenance_date: nextDate,
        });
      }
    });

    const maintenanceDue = dueVehicles.length;

    // Update dashboard cards
    document.getElementById("total-vehicles").textContent = total;

    document.getElementById("active-vehicles").textContent = active;

    document.getElementById("high-risk-vehicles").textContent = highRisk;

    document.getElementById("maintenance-due").textContent = maintenanceDue;

    // Update average risk score
    document.getElementById("average-risk-score").textContent =
      `${averageRisk.toFixed(1)}/100`;

    // Display vehicle and maintenance tables
    displayVehicleTable(vehicles);
    displayMaintenanceTable(dueVehicles);

    // Create risk distribution chart
    createRiskChart(lowRisk, mediumRisk, highRisk, total);
  } catch (error) {
    console.error("Dashboard error:", error);

    errorElement.textContent = "Unable to load dashboard data.";
  }
}

// Vehicle Risk Monitoring Table
function displayVehicleTable(vehicles) {
  const tableBody = document.getElementById("vehicle-risk-table-body");

  tableBody.replaceChildren();

  if (vehicles.length === 0) {
    const row = tableBody.insertRow();
    const cell = row.insertCell();

    cell.colSpan = 5;
    cell.textContent = "No vehicles available.";

    return;
  }

  vehicles.forEach((vehicle) => {
    const row = tableBody.insertRow();

    row.insertCell().textContent = vehicle.vehicle_id;
    row.insertCell().textContent = vehicle.vehicle_name;
    row.insertCell().textContent = vehicle.status;

    row.insertCell().textContent = `${vehicle.risk_score}/100`;

    const riskCell = row.insertCell();
    const riskBadge = document.createElement("span");

    riskBadge.textContent = vehicle.risk_level;
    riskBadge.classList.add("risk-badge");

    if (vehicle.risk_level === "Low") {
      riskBadge.classList.add("risk-low");
    } else if (vehicle.risk_level === "Medium") {
      riskBadge.classList.add("risk-medium");
    } else if (vehicle.risk_level === "High") {
      riskBadge.classList.add("risk-high");
    }

    riskCell.appendChild(riskBadge);
  });
}

// Create Doughnut Chart
function createRiskChart(low, medium, high, total) {
  const canvas = document.getElementById("riskChart");

  if (typeof Chart === "undefined") {
    document.getElementById("dashboard-error").textContent =
      "Chart library could not load. Check your internet connection.";

    return;
  }

  if (riskChart) {
    riskChart.destroy();
  }

  riskChart = new Chart(canvas, {
    type: "doughnut",

    plugins: [
      {
        id: "centerText",

        afterDatasetsDraw(chart) {
          const { ctx, chartArea } = chart;

          if (!chartArea) return;

          const arc = chart.getDatasetMeta(0).data[0];

          const x = arc ? arc.x : (chartArea.left + chartArea.right) / 2;

          const y = arc ? arc.y : (chartArea.top + chartArea.bottom) / 2;

          ctx.save();

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          ctx.font = "bold 36px Arial";
          ctx.fillStyle = "#ffffff";
          ctx.fillText(total, x, y - 12);

          ctx.font = "14px Arial";
          ctx.fillStyle = "#cbd5e1";
          ctx.fillText("Total Vehicles", x, y + 20);

          ctx.restore();
        },
      },
    ],

    data: {
      labels: ["Low Risk", "Medium Risk", "High Risk"],

      datasets: [
        {
          label: "Vehicle Count",
          data: [low, medium, high],
          backgroundColor: ["#22c55e", "#f59e0b", "#ef4444"],
          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "65%",

      plugins: {
        legend: {
          position: "bottom",

          labels: {
            color: "#e2e8f0",
            padding: 20,
            font: {
              size: 14,
            },
          },
        },

        tooltip: {
          callbacks: {
            label: function (context) {
              return `${context.label}: ${context.raw} vehicles`;
            },
          },
        },
      },
    },
  });
}

// Maintenance Due Vehicles Table
function displayMaintenanceTable(vehicles) {
  const tableBody = document.getElementById("maintenance-table-body");

  tableBody.replaceChildren();

  if (vehicles.length === 0) {
    const row = tableBody.insertRow();
    const cell = row.insertCell();

    cell.colSpan = 4;
    cell.textContent = "No maintenance due.";

    return;
  }

  vehicles.forEach((vehicle) => {
    const row = tableBody.insertRow();

    row.insertCell().textContent = vehicle.vehicle_id;
    row.insertCell().textContent = vehicle.vehicle_name;
    row.insertCell().textContent = vehicle.status;

    row.insertCell().textContent = vehicle.next_maintenance_date;
  });
}

document.addEventListener("DOMContentLoaded", loadDashboard);
