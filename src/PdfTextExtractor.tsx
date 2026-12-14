

import React, { useEffect, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

interface PdfTextExtractorProps {
  pdf: PDFDocumentProxy;
  pageNumber: number;
}

interface PdfTextItem {
  text: string;
  transform: number[];
  width: number;
  height: number;
  fontName: string;
}

const PdfTextExtractor: React.FC<PdfTextExtractorProps> = ({
  pdf,
  pageNumber,
}) => {
  const [items, setItems] = useState<PdfTextItem[]>([]);

  useEffect(() => {
    let cancelled = false;

    const extractText = async () => {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();

      const extracted: PdfTextItem[] = content.items
        .filter((item) => "str" in item)
        .map((item) => {
          const textItem = item as any;

          return {
            text: textItem.str,
            transform: textItem.transform,
            width: textItem.width,
            height: textItem.height,
            fontName: textItem.fontName,
          };
        });

      if (!cancelled) {
        setItems(extracted);
      }
    };

    extractText().catch(console.error);

    return () => {
      cancelled = true;
    };
  }, [pdf, pageNumber]);

  return (
    <div>
      <h3>Extracted PDF Text</h3>

      {items.map((item, index) => (
        <div key={index}>
          <span>{item.text}</span>
          <small> — Font: {item.fontName}</small>
        </div>
      ))}
    </div>
  );
};

export default PdfTextExtractor;
