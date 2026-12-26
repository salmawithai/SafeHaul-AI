async function loadMaintenance() {
  const tableBody = document.getElementById("maintenance-table-body");

  try {
    const response = await fetch("/api/maintenance/");

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    // Get today's local date
    const now = new Date();

    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    // Find overdue records
    const overdueRecords = data.filter(
      (record) =>
        record.status === "Scheduled" && record.scheduled_date < today,
    );

    // Update summary cards
    document.getElementById("total-records").textContent = data.length;

    document.getElementById("scheduled-records").textContent = data.filter(
      (record) => record.status === "Scheduled",
    ).length;

    document.getElementById("completed-records").textContent = data.filter(
      (record) => record.status === "Completed",
    ).length;

    document.getElementById("overdue-records").textContent =
      overdueRecords.length;

    // Clear previous table data
    tableBody.innerHTML = "";

    // Display maintenance records
    data.forEach((record) => {
      const row = document.createElement("tr");

      const isOverdue =
        record.status === "Scheduled" && record.scheduled_date < today;

      row.innerHTML = `
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      `;

      row.children[0].textContent = record.vehicle_id;
      row.children[1].textContent = record.vehicle_name;
      row.children[2].textContent = record.scheduled_date;
      row.children[3].textContent = record.completed_date || "Not Completed";

      row.children[4].textContent = isOverdue ? "Overdue" : record.status;

      row.children[5].textContent = record.service_notes || "-";

      // Show button only for scheduled records
      if (record.status === "Scheduled") {
        const button = document.createElement("button");

        button.className = "complete-btn";
        button.textContent = "Mark Completed";

        button.addEventListener("click", () => {
          markCompleted(record.id, button);
        });

        row.children[6].appendChild(button);
      } else {
        row.children[6].textContent = "Completed";
      }

      tableBody.appendChild(row);
    });

    // Handle empty records
    if (data.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7">No maintenance records found.</td>
        </tr>
      `;
    }
  } catch (error) {
    console.error("Maintenance loading error:", error);

    tableBody.innerHTML = `
      <tr>
        <td colspan="7">Unable to load maintenance records.</td>
      </tr>
    `;
  }
}

// Load maintenance records when page opens
document.addEventListener("DOMContentLoaded", loadMaintenance);

// Mark maintenance as completed
async function markCompleted(id, button) {
  const csrfToken = document.querySelector("[name=csrfmiddlewaretoken]")?.value;

  if (!csrfToken) {
    alert("CSRF token missing. Please refresh the page.");
    return;
  }

  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  button.disabled = true;
  button.textContent = "Updating...";

  try {
    const response = await fetch(`/api/maintenance/${id}/`, {
      method: "PATCH",

      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },

      body: JSON.stringify({
        status: "Completed",
        completed_date: today,
      }),
    });

    if (!response.ok) {
      throw new Error(`Update failed: ${response.status}`);
    }

    alert("Maintenance completed successfully!");

    await loadMaintenance();
  } catch (error) {
    console.error("Maintenance update error:", error);

    alert("Unable to update maintenance record.");

    button.disabled = false;
    button.textContent = "Mark Completed";
  }
}
