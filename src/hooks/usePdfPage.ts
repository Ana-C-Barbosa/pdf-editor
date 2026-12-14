
import { useEffect, useState } from "react";
import type { PDFDocumentProxy, PDFPageProxy, PageViewport } from "pdfjs-dist";
import { TextLayer } from "pdfjs-dist";

interface UsePdfPageOptions {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  scale: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  textLayerRef: React.RefObject<HTMLDivElement | null>;
}

export function usePdfPage({
  pdf,
  pageNumber,
  scale,
  canvasRef,
  textLayerRef,
}: UsePdfPageOptions) {
  const [page, setPage] = useState<PDFPageProxy | null>(null);
  const [viewport, setViewport] = useState<PageViewport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: ReturnType<PDFPageProxy["render"]> | null = null;
    let textLayerTask: TextLayer | null = null;

    const renderPage = async () => {
      try {
        setLoading(true);
        setError(null);

        const canvas = canvasRef.current;
        const textLayerDiv = textLayerRef.current;

        if (!canvas || !textLayerDiv) return;

        const pdfPage = await pdf.getPage(pageNumber);

        if (cancelled) return;

        const pageViewport = pdfPage.getViewport({ scale });
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Unable to get canvas context");
        }

        const outputScale = window.devicePixelRatio || 1;

        canvas.width = Math.floor(pageViewport.width * outputScale);
        canvas.height = Math.floor(pageViewport.height * outputScale);

        canvas.style.width = `${pageViewport.width}px`;
        canvas.style.height = `${pageViewport.height}px`;

        setPage(pdfPage);
        setViewport(pageViewport);

        textLayerDiv.replaceChildren();

        textLayerDiv.style.width = `${pageViewport.width}px`;
        textLayerDiv.style.height = `${pageViewport.height}px`;

        renderTask = pdfPage.render({
          canvas,
          canvasContext: context,
          viewport: pageViewport,
          transform:
            outputScale !== 1
              ? [outputScale, 0, 0, outputScale, 0, 0]
              : undefined,
        });

        textLayerTask = new TextLayer({
          textContentSource: pdfPage.streamTextContent(),
          container: textLayerDiv,
          viewport: pageViewport,
        });

        await Promise.all([
          renderTask.promise,
          textLayerTask.render(),
        ]);

        if (!cancelled) {
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error);
          setLoading(false);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;

      renderTask?.cancel();
      textLayerTask?.cancel();

      textLayerRef.current?.replaceChildren();
    };
  }, [pdf, pageNumber, scale, canvasRef, textLayerRef]);

  return {
    page,
    viewport,
    loading,
    error,
  };
}