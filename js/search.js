// search.js

document.addEventListener("DOMContentLoaded", function () {
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  // Map of keywords to service IDs
  const services = {
    plumbing: "plumbing",
    plumber: "plumbing",
    pipe: "plumbing",

    electrical: "electrical",
    electrician: "electrical",
    wiring: "electrical",

    carpentry: "carpentry",
    carpenter: "carpentry",
    wood: "carpentry",

    painting: "painting",
    painter: "painting",
    paint: "painting",

    appliance: "appliance",
    appliances: "appliance",
    fridge: "appliance",
    cooker: "appliance",
    washing: "appliance",

    maintenance: "maintenance",
    handyman: "maintenance",
    general: "maintenance"
  };

  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();

    if (query.length === 0) {
      alert("Please enter a service to search.");
      return;
    }

    // Try exact match first
    if (services[query]) {
      window.location.href = `services.html#${services[query]}`;
      return;
    }

    // Try partial match
    for (const key in services) {
      if (query.includes(key)) {
        window.location.href = `services.html#${services[key]}`;
        return;
      }
    }

    // If no match found
    alert("No matching service found. Please try another search.");
  });
});
