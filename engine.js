
class ChessEngine {
  constructor() {
    this.worker = null;
    this.ready = false;
  }

  async load() {
    if (this.worker) return;

    try {
      this.worker = new Worker(
        chrome.runtime.getURL("engine/stockfish.js")
      );

      this.worker.onmessage = event => {
        const message = event.data;

        if (message === "uciok") {
          this.ready = true;
          console.log("Stockfish hazır!");
        }

        console.log("Stockfish:", message);
      };

      this.worker.postMessage("uci");
    } catch (error) {
      console.error("Motor yüklenemedi:", error);
    }
  }

  analyze(fen, depth = 12) {
    if (!this.ready) {
      console.warn("Motor henüz hazır değil.");
      return;
    }

    this.worker.postMessage("position fen " + fen);
    this.worker.postMessage("go depth " + depth);
  }

  stop() {
    if (this.worker) {
      this.worker.postMessage("stop");
    }
  }
}

const chessEngine = new ChessEngine();
