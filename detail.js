/* K Sivasriram: the detail window, the 32-point scorecard and the grade badge.

   Provides two things the rest of the site uses:
     Spin.gradeBadge(grade)  returns the A/B/C circle badge as HTML (catalog.js uses it)
     Spin.openDetail(id)     opens the window for one device (catalog.js calls it)

   The warranty part of the window is drawn by Praveen's Spin.renderWarranty (warranty.js). */
window.Spin = window.Spin || {};

/* ---------- Grade badge ---------- */

// Plain-language meaning of each grade, shown in the detail window and as a hover tip.
Spin.GRADE_NOTES = {
  A: "Looks and works like new. No visible marks.",
  B: "Works perfectly. Light scratches or scuffs on the body.",
  C: "Works, but shows clear wear. Cheapest option."
};

Spin.gradeBadge = function (grade) {
  const tip = `Grade ${grade}: ${Spin.GRADES[grade]}. ${Spin.GRADE_NOTES[grade]}`;
  return `<span class="chip grade-${grade}" title="${tip}" aria-hidden="true">${grade}</span>`;
};

/* ---------- Scorecard ---------- */

// True when the device passed every check in a group (for example "Camera").
function groupPassed(p, group) {
  return Spin.CHECKS[group].every((check) => !p.fails.includes(check));
}

function passText(ok) {
  return ok ? '<span class="ok">✓ Pass</span>' : '<span class="fail">✕ Needs attention</span>';
}

// The five headline results: display pixels, battery %, camera, keyboard, Wi-Fi.
function keyResultsHTML(p) {
  const batteryClass = p.battery < 80 ? "bar low" : "bar";
  const pixelText = p.deadPixels === 0
    ? "No dead pixels"
    : `${p.deadPixels} dead pixel${p.deadPixels > 1 ? "s" : ""}`;

  return `
    <dl class="quick">
      <div><dt>Display pixels</dt><dd>${pixelText}</dd></div>
      <div>
        <dt>Battery health</dt><dd>${p.battery}%</dd>
        <div class="${batteryClass}" role="img" aria-label="Battery health ${p.battery} percent">
          <span style="width:${p.battery}%"></span>
        </div>
      </div>
      <div><dt>Camera</dt><dd>${passText(groupPassed(p, "Camera"))}</dd></div>
      <div><dt>Keyboard and input</dt><dd>${passText(groupPassed(p, "Keyboard & input"))}</dd></div>
      <div><dt>Wi-Fi and ports</dt><dd>${passText(groupPassed(p, "Wi-Fi & ports"))}</dd></div>
    </dl>`;
}

// All 32 checks, grouped, each marked pass or fail.
function fullChecklistHTML(p) {
  return Object.entries(Spin.CHECKS).map(([group, checks]) => `
    <div class="group">
      <h4>${group}</h4>
      <ul class="checks">
        ${checks.map((name) => {
          const failed = p.fails.includes(name);
          return `<li class="${failed ? "fail" : "ok"}">${failed ? "✕" : "✓"} ${name}</li>`;
        }).join("")}
      </ul>
    </div>`).join("");
}

function scorecardHTML(p) {
  const passedCount = Spin.TOTAL_CHECKS - p.fails.length;
  return `
    ${keyResultsHTML(p)}
    <h3>Full check: ${passedCount} of ${Spin.TOTAL_CHECKS} points passed</h3>
    ${fullChecklistHTML(p)}`;
}

/* ---------- The window ---------- */

Spin.openDetail = function (id) {
  const dialog = document.getElementById("detail");
  const p = Spin.findProduct(id);

  dialog.innerHTML = `
    <div class="sheet">
      <button class="close" type="button">Close</button>
      <h2>${p.name}</h2>
      <p class="specs">${p.brand}, ${p.cpu}. ${p.ram} GB RAM, ${p.storage} GB.</p>
      <div class="grade-line">
        ${Spin.gradeBadge(p.grade)}
        <div>
          <strong>Grade ${p.grade}: ${Spin.GRADES[p.grade]}</strong>
          <p class="specs">${Spin.GRADE_NOTES[p.grade]}</p>
        </div>
      </div>

      <h3>Key results</h3>
      ${scorecardHTML(p)}

      <h3>Choose your warranty</h3>
      <div id="warranty-slot"></div>
    </div>`;

  // Praveen's code draws inside this slot.
  Spin.renderWarranty(p, dialog.querySelector("#warranty-slot"));

  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.showModal();
};

// Clicking the dark area outside the window closes it.
document.getElementById("detail").addEventListener("click", (event) => {
  if (event.target.id === "detail") event.target.close();
});
