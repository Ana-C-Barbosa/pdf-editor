import React, { type ReactNode } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { PdfPage } from "@components/page/PdfPage";

import '@components/document/PdfDocument.css';

interface PdfDocumentProps {
    pdf: PDFDocumentProxy;
    scale?: number;
}

const PdfDocument: React.FC<PdfDocumentProps> = ({
    pdf,
    scale = 1.5,
}) => {

    const renderPage = (pageNumber: number): ReactNode => {
        return <PdfPage key={pageNumber} pdf={pdf} pageNumber={pageNumber} scale={scale} />;
    }

    const renderDocument = (): ReactNode[] | null => {
        if (!pdf.numPages) return null;
        const pages: ReactNode[] = [];
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
            pages.push(renderPage(pageNumber))
        }
        return pages;
    }

    return (
        <div className="pdf-document">
            {renderDocument()}
        </div>
    );
};

export default PdfDocument;