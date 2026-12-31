console.log("Bot Antrenmanı: Chess.com bağlantısı hazır.");

const isChessCom = window.location.hostname === "www.chess.com";

if (isChessCom) {
  console.log("Chess.com sayfası algılandı.");
}
