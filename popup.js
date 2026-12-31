const pages = [...document.querySelectorAll(".page")];
function showPage(name) {
  pages.forEach(page => page.classList.toggle("active", page.id === name));
}
document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});
document.getElementById("premiumBtn").addEventListener("click", () => showPage("premium"));
document.querySelectorAll('input[name="level"]').forEach(input => {
  input.addEventListener("change", () => {
    document.getElementById("savedLevel").textContent =
      `Seçilen seviye: ${input.value}. Motor bağlantısı sonraki aşamada eklenecek.`;
  });
});