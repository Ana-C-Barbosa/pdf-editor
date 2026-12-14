import type { ReactNode } from "react";
import { AnnotationStatus, AnnotationType, type PdfAnnotation } from "@infrastructure/database/PdfAnnotation";

import "@components/annotation/AnnotationLayer.css";

type AnnotationLayerProps = {
  annotation: PdfAnnotation;
  hoveredAnnotationId: string | null;
  onHoverAnnotation: (id: string) => void;
}

export const AnnotationLayer: React.FC<AnnotationLayerProps> = ({
  annotation,
  hoveredAnnotationId,
  onHoverAnnotation,
}) => {

  if (!annotation.position.length) return null;

  const isHovered = (hoveredAnnotationId !== null) && (hoveredAnnotationId === annotation.id);
  const isApprovedSuggestion = annotation.type === AnnotationType.SUGGESTION && annotation.status === AnnotationStatus.APPROVED;

  const renderText = () => {
    if (isApprovedSuggestion) return annotation.text
    return null;
  }

  const renderAnnotationLayerRects = (): ReactNode[] => {
    const rects: ReactNode[] = [];
    for (let index = 0; index < annotation.position.length; index++) {
      const rect = annotation.position[index];
      rects.push(
        <div
          key={`${annotation.id}-${index}`}
          className={`annotation ${annotation.type} ${annotation.type === "highlight" ? annotation.color : ""} ${isHovered ? 'hovered' : ''} ${isApprovedSuggestion ? 'approved-suggestion' : ''}`}
          style={{
            left: rect.x,
            top: rect.y,
            width: rect.width,
            height: rect.height,
          }}
          onMouseEnter={() => onHoverAnnotation(annotation.id)}
          onMouseLeave={() => onHoverAnnotation(annotation.id)}
        >
          {renderText()}
        </div>
      );
    }
    return rects;
  }

  return (
    <div className="annotation-layer">
      {renderAnnotationLayerRects()}
    </div>
  );
}