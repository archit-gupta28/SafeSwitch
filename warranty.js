/* Praveen: the warranty selector, live total and order summary.

   Spin.renderWarranty(product, el) is called by detail.js each time a device window opens.
   Everything is drawn inside the element "el". */
window.Spin = window.Spin || {};

// The 1-year plan costs 8% of the price, rounded to the nearest 100 rupees.
function extendedCost(p) {
  return Math.round((p.price * Spin.EXTENDED_RATE) / 100) * 100;
}

Spin.renderWarranty = function (p, el) {
  el.innerHTML = `
    <fieldset class="plans">
      <legend class="sr-only">Warranty plan</legend>

      <label class="plan">
        <input type="radio" name="plan" value="standard" checked>
        <div>Standard 6-month warranty
          <span>Included. Covers hardware faults found after delivery.</span></div>
      </label>

      <label class="plan">
        <input type="radio" name="plan" value="extended">
        <div>Extended 1-year protection plan, +${Spin.rupees(extendedCost(p))}
          <span>Doubles the cover and adds one free battery check at month 6.</span></div>
      </label>
    </fieldset>

    <div class="total"><span>Total</span><strong id="total">${Spin.rupees(p.price)}</strong></div>
    <button class="reserve" type="button">Reserve this device</button>
    <p id="confirm" hidden></p>`;

  const totalEl = el.querySelector("#total");
  const confirmEl = el.querySelector("#confirm");

  const chosenPlan = () => el.querySelector('input[name="plan"]:checked').value;
  const finalPrice = () => p.price + (chosenPlan() === "extended" ? extendedCost(p) : 0);

  // Switching plan updates the total and clears any old confirmation.
  el.querySelectorAll('input[name="plan"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      totalEl.textContent = Spin.rupees(finalPrice());
      confirmEl.hidden = true;
    });
  });

  // Reserving shows a short order summary.
  el.querySelector(".reserve").addEventListener("click", () => {
    const planName = chosenPlan() === "extended" ? "1-year protection plan" : "6-month warranty";
    confirmEl.textContent =
      `Reserved: ${p.name} (Grade ${p.grade}) with the ${planName}. Total ${Spin.rupees(finalPrice())}.`;
    confirmEl.hidden = false;
  });
};
