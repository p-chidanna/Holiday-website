/* AI assistance note (for academic integrity):
   ChatGPT used to help draft initial JS structure for rendering + filtering + sorting.
   Prompt used: "Create beginner-friendly vanilla JS to render holiday package cards,
   filter by destination and budget, and sort by price."
   I reviewed and edited the code to fit my HTML structure and styling. */

(function () {
  // Only run this code on the Packages page
  const grid = document.getElementById("packageGrid");
  if (!grid) return;

  const destinationSelect = document.getElementById("filterDestination");
  const budgetSelect = document.getElementById("filterBudget");
  const sortSelect = document.getElementById("sortPrice");
  const resultsText = document.getElementById("resultsText");

  // Package data (prototype)
  // You can expand this list later with more packages/images.
  const packages = [
    {
      id: "beach-escape",
      title: "Sunny Beach Escape",
      destination: "beach",
      nights: 3,
      includes: "Flights included",
      price: 399,
      image: "assets/images/beach.jpg",
      link: "package-detail.html"
    },
    {
      id: "city-break",
      title: "City Break Weekend",
      destination: "city",
      nights: 2,
      includes: "Central hotel",
      price: 249,
      image: "assets/images/city.jpg",
      link: "package-detail.html"
    },
    {
      id: "mountain-adventure",
      title: "Mountain Adventure",
      destination: "mountain",
      nights: 5,
      includes: "Guided tours",
      price: 599,
      image: "assets/images/mountain.jpg",
      link: "package-detail.html"
    },
    {
      id: "budget-city",
      title: "Budget City Explorer",
      destination: "city",
      nights: 3,
      includes: "Breakfast included",
      price: 289,
      image: "assets/images/city.jpg",
      link: "package-detail.html"
    },
    {
      id: "mid-beach",
      title: "Coastal Comfort Getaway",
      destination: "beach",
      nights: 4,
      includes: "Transfers included",
      price: 449,
      image: "assets/images/beach.jpg",
      link: "package-detail.html"
    }
  ];

  function budgetBucket(price) {
    if (price < 300) return "under300";
    if (price >= 300 && price <= 500) return "300to500";
    return "500plus";
  }

  function applyFiltersAndSort() {
    const destinationValue = destinationSelect.value;
    const budgetValue = budgetSelect.value;
    const sortValue = sortSelect.value;

    let filtered = packages.filter((pkg) => {
      const matchesDestination =
        destinationValue === "all" || pkg.destination === destinationValue;

      const matchesBudget =
        budgetValue === "all" || budgetBucket(pkg.price) === budgetValue;

      return matchesDestination && matchesBudget;
    });

    if (sortValue === "low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    renderPackages(filtered);
    updateResults(filtered.length);
  }

  function renderPackages(list) {
    grid.innerHTML = "";

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="card">
          <h3>No packages found</h3>
          <p>Try changing your filters.</p>
        </div>
      `;
      return;
    }

    const cardsHtml = list
      .map((pkg) => {
        const destinationLabel =
          pkg.destination.charAt(0).toUpperCase() + pkg.destination.slice(1);

        return `
          <article class="card">
            <img src="${pkg.image}" alt="${pkg.title} destination image">
            <div class="tag">${destinationLabel}</div>
            <h3>${pkg.title}</h3>
            <p>${pkg.nights} nights • ${pkg.includes} • <strong>From $${pkg.price}</strong></p>
            <a href="${pkg.link}">View details</a>
          </article>
        `;
      })
      .join("");

    grid.innerHTML = cardsHtml;
  }

  function updateResults(count) {
    resultsText.textContent = `${count} package${count === 1 ? "" : "s"} shown`;
  }

  // Event listeners (interaction)
  destinationSelect.addEventListener("change", applyFiltersAndSort);
  budgetSelect.addEventListener("change", applyFiltersAndSort);
  sortSelect.addEventListener("change", applyFiltersAndSort);

  // Initial render
  applyFiltersAndSort();
})();
