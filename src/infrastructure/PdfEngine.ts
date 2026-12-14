
import * as pdfjsLib from "pdfjs-dist";

const PDF_PATH = "./source-document.pdf";

export class PdfEngine {

  constructor() {
    this.loadWorkers();
  }

  private loadWorkers() {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url
    ).toString();
  }

  public async loadFile(): Promise<pdfjsLib.PDFDocumentProxy> {
    try {
      const loadingTask = pdfjsLib.getDocument({ url: PDF_PATH });
      return await loadingTask.promise;
    } catch (error) {
      throw new Error("It was not possible to load the PDF.", { cause: error })
    }
  }
}