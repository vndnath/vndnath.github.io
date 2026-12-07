// The Real Cost - interactive site about affordable education
// Tuition: College Board, Trends in College Pricing 2026 (yearly tuition & fees)
const tuition = {
  cc: 4210 * 2 + 12290 * 2,   // 2 years community college + 2 years in-state
  instate: 12290 * 4,
  outstate: 32730 * 4,
  private: 46350 * 4
};

const facts = {
  cc: "Community college tuition averages <b>$4,210</b> a year, way less than a four-year school.",
  instate: "In-state tuition averages <b>$12,290</b> a year, but it changes a lot by state.",
  outstate: "Out-of-state students pay about <b>$20,000 more</b> per year than in-state students.",
  private: "Private tuition averages <b>$46,350</b> a year. After aid, the average is closer to <b>$17,280</b>."
};

let picked = null;
const money = n => "$" + Math.round(n).toLocaleString();

// switch screens
function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
  if (id === "s-borrow") updateLoan();
  if (id === "s-life") setTimeout(() => document.querySelectorAll(".fill").forEach(f => f.classList.add("show")), 100);
}
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => show(btn.dataset.go)));

// step 1: pick a school
document.querySelectorAll("[data-school]").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll("[data-school]").forEach(c => c.classList.remove("picked"));
    card.classList.add("picked");
    picked = card.dataset.school;
    document.getElementById("fact-1").innerHTML = facts[picked];
    document.getElementById("fact-1").classList.remove("hidden");
    document.getElementById("to-borrow").classList.remove("hidden");
  });
});

// step 2: loan calculator
function updateLoan() {
  const total = tuition[picked];
  const pct = document.getElementById("borrow").value / 100;
  const loan = total * pct;

  // 10-year loan at an example 6.5% rate
  const r = 0.065 / 12, months = 120;
  const monthly = loan * r / (1 - Math.pow(1 + r, -months));

  document.getElementById("total-cost").textContent = money(total);
  document.getElementById("borrow-pct").textContent = Math.round(pct * 100) + "%";
  document.getElementById("loan-amt").textContent = money(loan);
  document.getElementById("monthly").textContent = money(monthly);
  document.getElementById("total-paid").textContent = money(monthly * months);

  document.getElementById("fact-2").innerHTML = loan > 25000
    ? "That's more than the typical borrower, who owes <b>$20,000 to $24,999</b>."
    : "For reference, the typical borrower owes <b>$20,000 to $24,999</b>.";
}
document.getElementById("borrow").addEventListener("input", updateLoan);

// start over
document.getElementById("restart").addEventListener("click", () => {
  picked = null;
  document.querySelectorAll(".picked").forEach(c => c.classList.remove("picked"));
  document.getElementById("fact-1").classList.add("hidden");
  document.getElementById("to-borrow").classList.add("hidden");
  document.querySelectorAll(".fill").forEach(f => f.classList.remove("show"));
});
