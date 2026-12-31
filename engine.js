
class ChessEngine {
  constructor() {
    this.worker = null;
    this.ready = false;
  }

  load() {
    return new Promise((resolve, reject) => {
      if (this.worker) {
        resolve();
        return;
      }

      try {
        this.worker = new Worker(
          chrome.runtime.getURL(""engine/stockfish-19-lite-single.js"")
        );

        this.worker.onmessage = event => {
          const message = String(event.data);

          if (message === "uciok") {
            this.ready = true;
            resolve();
          }
        };

        this.worker.onerror = error => {
          reject(error);
        };

        this.worker.postMessage("uci");
      } catch (error) {
        reject(error);
      }
    });
  }

  analyze(fen, depth = 12) {
    if (!this.ready) {
      console.warn("Stockfish henüz hazır değil.");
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
