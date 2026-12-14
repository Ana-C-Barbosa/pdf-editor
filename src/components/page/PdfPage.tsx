import { useRef, useState, type ReactNode } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { SelectionToolbar } from "@components/toolbar/SelectionToolbar";
import { usePdfPage } from "@hooks/usePdfPage";
import { AnnotationLayer } from "@components/annotation/AnnotationLayer";
import { useAnnotations } from "@hooks/useAnnotations";
import { AnnotationSidebar } from "@components/sidebar/AnnotationSidebar";

import "@components/page/PdfPage.css";

type PDFPageProps = {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  scale: number;
};

export const PdfPage = ({
  pdf,
  pageNumber,
  scale,
}: PDFPageProps) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);

  const [hoveredAnnotationId, setHoveredAnnotationId] = useState<string | null>(null);

  const { viewport, error } = usePdfPage({
    pdf,
    pageNumber,
    scale,
    canvasRef,
    textLayerRef,
  });

  const { annotations } = useAnnotations();

  const pageAnnotations = annotations.filter(
    (annotation) =>
      annotation.position.some(
        (position) => position.pageNumber === pageNumber
      )
  );

  if (error) {
    return <div>Unable to render PDF page: {error.message}</div>;
  }

  const onHoverAnnotation = (id: string) => {
    if (hoveredAnnotationId === id) setHoveredAnnotationId(null);
    else setHoveredAnnotationId(id);
  };

  const renderAnnotations = (): ReactNode[] | null => {
    if (!viewport) return null;
    const annotations = [];
    for (const annotation of pageAnnotations) {
      annotations.push(
        <AnnotationLayer annotation={annotation} hoveredAnnotationId={hoveredAnnotationId} onHoverAnnotation={onHoverAnnotation} />
      )
    }
    return annotations;
  }

  const renderToolbar = (): ReactNode | null => {
    if (!viewport) return null;
    return (
      <SelectionToolbar
        pageNumber={pageNumber}
        viewport={viewport}
        textLayerRef={textLayerRef}
      />
    );
  }

  return (
    <div ref={pageRef} className="pdf-page" data-page-number={pageNumber}>
      <canvas ref={canvasRef} className="pdf-canvas" />
      {renderAnnotations()}
      <div ref={textLayerRef} className="pdf-text-layer" />
      {renderToolbar()}
      <AnnotationSidebar annotations={pageAnnotations} hoveredAnnotationId={hoveredAnnotationId} onHoverAnnotation={onHoverAnnotation}/>
    </div>
  );
};