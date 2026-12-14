import { useCallback, useState } from "react";
import { annotationsDatabase } from "@infrastructure/database/PdfAnnotationsDatabase";
import { annotationEvents } from "@infrastructure/database/AnnotationEvents";

export const useDeleteAnnotation = () => {
  const [loading, setLoading] = useState(false);

  const deleteAnnotation = useCallback(
    async (id: string) => {
      setLoading(true);

      try {
        const annotation = await annotationsDatabase.getById(id);

        if (!annotation) {
          throw new Error("Annotation not found");
        }

        await annotationsDatabase.delete(annotation.id);

        annotationEvents.notify();
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    deleteAnnotation,
    loading,
  };
}