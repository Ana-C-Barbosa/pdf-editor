import { useCallback, useState } from "react";
import { annotationsDatabase } from "@infrastructure/database/PdfAnnotationsDatabase";
import { annotationEvents } from "@infrastructure/database/AnnotationEvents";
import { AnnotationType } from "@infrastructure/database/PdfAnnotation";

type UpdateAnnotationProps = {
  id: string,
  text: string,
}

export const useUpdateAnnotation = () => {
  const [loading, setLoading] = useState(false);

  const updateAnnotation = useCallback(
    async ({ id, text }: UpdateAnnotationProps) => {
      setLoading(true);

      try {
        const annotation = await annotationsDatabase.getById(id);

        if (!annotation)
          throw new Error("Annotation not found");

        if (annotation.type !== AnnotationType.SUGGESTION && annotation.type !== AnnotationType.COMMENT)
          throw new Error("Only Comments and suggestions can be updated");

        if (annotation.type !== AnnotationType.SUGGESTION)
          await annotationsDatabase.update({ ...annotation, text, ready: true });
        else
          await annotationsDatabase.update({ ...annotation, text, ready: true });

        annotationEvents.notify();
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    updateAnnotation,
    loading,
  };
}