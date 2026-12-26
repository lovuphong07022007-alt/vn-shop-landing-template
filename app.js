const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const selectedPlan = document.getElementById("selectedPlan");
const orderForm = document.getElementById("orderForm");
const orderResult = document.getElementById("orderResult");
const orderSummary = document.getElementById("orderSummary");
const copyOrderBtn = document.getElementById("copyOrderBtn");

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".select-plan").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedPlan.value = btn.dataset.plan;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const plan = selectedPlan.value;
  const note = document.getElementById("customerNote").value.trim() || "Không có";

  orderSummary.textContent = [
    "ĐƠN ĐẶT HÀNG MỚI",
    `- Khách hàng: ${name}`,
    `- SĐT/Zalo: ${phone}`,
    `- Gói chọn: ${plan}`,
    `- Ghi chú: ${note}`,
  ].join("\n");

  orderResult.classList.remove("hidden");
});

copyOrderBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(orderSummary.textContent);
    copyOrderBtn.textContent = "Đã sao chép ✓";
    setTimeout(() => {
      copyOrderBtn.textContent = "Sao chép để gửi Zalo / Messenger";
    }, 1800);
  } catch {
    copyOrderBtn.textContent = "Hãy bôi đen & Ctrl+C để sao chép";
  }
});
