/* Archit: the filter bar and the grid of device cards.
   This file calls two things that teammates provide:
     Spin.gradeBadge(grade)  from detail.js  (the A/B/C circle badge)
     Spin.openDetail(id)     from detail.js  (opens the detail window) */
window.Spin = window.Spin || {};

Spin.initCatalog = function () {
  const form = document.getElementById("filters");
  const listEl = document.getElementById("list");

  // Fill the brand dropdown from the data so it never goes out of date.
  [...new Set(Spin.PRODUCTS.map((p) => p.brand))].sort().forEach((brand) => {
    form.brand.add(new Option(brand, brand));
  });

  // A device is shown only if it passes every filter that is switched on.
  function matchesFilters(p) {
    return (!form.type.value    || p.type === form.type.value)
        && (!form.brand.value   || p.brand === form.brand.value)
        && (!form.ram.value     || p.ram === Number(form.ram.value))
        && (!form.storage.value || p.storage === Number(form.storage.value))
        && (!form.tier.value    || p.tier === form.tier.value)
        && p.price <= Number(form.budget.value);
  }

  function listingHTML(p) {
    const storageLabel = p.type === "laptop" ? "SSD" : "storage";
    return `
      <li>
        <button class="listing" data-id="${p.id}">
          <span class="card-top">
            ${Spin.gradeBadge(p.grade)}
            <span class="grade-name">${Spin.GRADES[p.grade]}</span>
            <span class="batt">Battery ${p.battery}%</span>
          </span>
          <span class="name">${p.name}</span>
          <span class="specs">${p.brand}, ${p.cpu}</span>
          <span class="specs">${p.ram} GB RAM, ${p.storage} GB ${storageLabel}</span>
          <span class="price">${Spin.rupees(p.price)}<small>6-month warranty included</small></span>
        </button>
      </li>`;
  }

  function render() {
    document.getElementById("budgetText").textContent = Spin.rupees(Number(form.budget.value));
    const results = Spin.PRODUCTS.filter(matchesFilters).sort((a, b) => a.price - b.price);
    listEl.innerHTML = results.map(listingHTML).join("");
    document.getElementById("count").textContent = `${results.length} of ${Spin.PRODUCTS.length} devices, cheapest first`;
    document.getElementById("empty").hidden = results.length > 0;
  }

  form.addEventListener("input", render);
  document.getElementById("reset").addEventListener("click", () => { form.reset(); render(); });
  listEl.addEventListener("click", (event) => {
    const row = event.target.closest(".listing");
    if (row) Spin.openDetail(Number(row.dataset.id));
  });

  render();
};
