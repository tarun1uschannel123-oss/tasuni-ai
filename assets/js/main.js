document.addEventListener("DOMContentLoaded", function () {
  const data = window.NEXORA_DATA;

  if (!data) {
    console.error("NEXORA data not found.");
    return;
  }

  console.log("Welcome to " + data.brand.name);
  console.log("Our AI product: " + data.product.name);

  document.querySelectorAll(".service-grid article").forEach(function (card, index) {
    card.setAttribute("data-service", String(index + 1));
  });

  const tasuniSection = document.querySelector("#tasuni");

  if (tasuniSection) {
    tasuniSection.setAttribute("data-powered-by", data.brand.name);
  }
});
