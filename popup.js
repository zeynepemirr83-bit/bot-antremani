
const pages = [...document.querySelectorAll(".page")];

// Sayfa geçişleri
function showPage(name) {
  pages.forEach(page => {
    page.classList.toggle("active", page.id === name);
  });
}

// Menü geçişleri
document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

// Premium sayfası
const premiumBtn = document.getElementById("premiumBtn");

if (premiumBtn) {
  premiumBtn.addEventListener("click", () => {
    showPage("premium");
  });
}

// Zorluk ayarları
const levelInputs = document.querySelectorAll('input[name="level"]');
const savedLevel = document.getElementById("savedLevel");

function updateLevel(level) {
  if (savedLevel) {
    savedLevel.textContent = `Seçilen seviye: ${level}`;
  }

  if (typeof chrome !== "undefined" && chrome.storage) {
    chrome.storage.local.set({ botLevel: level });
  }
}

levelInputs.forEach(input => {
  input.addEventListener("change", () => {
    if (input.checked) {
      updateLevel(input.value);
    }
  });
});

// Kayıtlı zorluğu yükle
if (typeof chrome !== "undefined" && chrome.storage) {
  chrome.storage.local.get("botLevel", result => {
    if (result.botLevel) {
      levelInputs.forEach(input => {
        input.checked = input.value === result.botLevel;
      });

      if (savedLevel) {
        savedLevel.textContent =
          `Seçilen seviye: ${result.botLevel}`;
      }
    }
  });
}

// Stockfish bağlantı testi
const testEngineBtn =
  document.getElementById("testEngineBtn");

const engineStatus =
  document.getElementById("engineStatus");

if (testEngineBtn && engineStatus) {
  testEngineBtn.addEventListener("click", async () => {
    engineStatus.textContent = "Stockfish yükleniyor...";
    testEngineBtn.disabled = true;

    try {
      await chessEngine.load();

      engineStatus.textContent =
        "Stockfish bağlantısı hazır!";
    } catch (error) {
      engineStatus.textContent =
        "Bağlantı hatası: " + error.message;

      console.error("Stockfish hatası:", error);
    } finally {
      testEngineBtn.disabled = false;
    }
  });
}
