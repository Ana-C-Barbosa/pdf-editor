import type { PdfAnnotation } from "@infrastructure/database/PdfAnnotation";
import { AnnotationCard } from "@components/sidebar/AnnotationCard";

import '@components/sidebar/AnnotationSidebar.css';

type AnnotationSidebarProps = {
  annotations: PdfAnnotation[];
  hoveredAnnotationId: string | null;
  onHoverAnnotation: (id: string) => void;
};

export const AnnotationSidebar: React.FC<AnnotationSidebarProps> = ({
  annotations,
  hoveredAnnotationId,
  onHoverAnnotation,
}) => {
  return (
    <div className="annotation-sidebar">
      {annotations.map((annotation) => {
        return (
          <AnnotationCard
            key={annotation.id}
            annotation={annotation}
            hoveredAnnotationId={hoveredAnnotationId}
            onHoverAnnotation={onHoverAnnotation}
          />
        );
      })}
    </div>
  );
};