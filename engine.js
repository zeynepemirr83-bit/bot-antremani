class ChessEngine {
  constructor() {
    this.worker = null;
    this.ready = false;
    this.loadPromise = null;
    this.analysisPromise = null;
    this.onInfo = null;
  }

  load() {
    if (this.ready) return Promise.resolve();
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = new Promise((resolve, reject) => {
      try {
        this.worker = new Worker(
          chrome.runtime.getURL(
            "engine/stockfish_19_lite_single.js"
          )
        );

        this.worker.onmessage = event => {
          const message = String(event.data);

          if (message === "uciok") {
            this.worker.postMessage("isready");
          }

          if (message === "readyok") {
            this.ready = true;
            resolve();
          }

          if (message.startsWith("info ")) {
            if (this.onInfo) {
              this.onInfo(message);
            }
          }

          if (message.startsWith("bestmove ")) {
            if (this.analysisPromise) {
              this.analysisPromise(message);
              this.analysisPromise = null;
            }
          }
        };

        this.worker.onerror = error => {
          this.loadPromise = null;
          reject(error);
        };

        this.worker.postMessage("uci");

      } catch (error) {
        this.loadPromise = null;
        reject(error);
      }
    });

    return this.loadPromise;
  }

  async analyze(fen, depth = 12) {
    await this.load();

    if (this.analysisPromise) {
      this.stop();
    }

    return new Promise(resolve => {
      this.analysisPromise = resolve;

      this.worker.postMessage("position fen " + fen);
      this.worker.postMessage("go depth " + depth);
    });
  }

  stop() {
    if (this.worker && this.ready) {
      this.worker.postMessage("stop");
    }
  }

  close() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.ready = false;
      this.loadPromise = null;
      this.analysisPromise = null;
    }
  }
}

const chessEngine = new ChessEngine();
