import React, { useEffect, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

import PdfDocument from "@components/document/PdfDocument";
import { PdfEngine } from "@infrastructure/PdfEngine";

export const PdfViewer: React.FC = () => {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [loading, setLoading] = useState(true);

  const pdfEngine = new PdfEngine();

  useEffect(() => {
    let cancelled = false;

    const loadPdf = async () => {
      try {
        const document = await pdfEngine.loadFile();
        if (!cancelled) setPdf(document);
      } catch (error) {
        console.error("Error loading PDF:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPdf();

    return () => { cancelled = true };
  }, []);

  if (loading) return <p>Loading PDF...</p>;

  if (!pdf) return <p>Unable to load PDF.</p>;

  return (
    <React.Fragment>
      <PdfDocument pdf={pdf} scale={1.5} />
    </React.Fragment>
      
  );
};
