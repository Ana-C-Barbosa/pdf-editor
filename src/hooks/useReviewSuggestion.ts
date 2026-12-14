import { useCallback, useState } from "react";
import { annotationsDatabase } from "@infrastructure/database/PdfAnnotationsDatabase";
import { annotationEvents } from "@infrastructure/database/AnnotationEvents";
import { AnnotationStatus, AnnotationType } from "@infrastructure/database/PdfAnnotation";

type ReviewDecision = AnnotationStatus.APPROVED | AnnotationStatus.REJECTED;

export const useReviewSuggestion = () => {
  const [loading, setLoading] = useState(false);

  const reviewSuggestion = useCallback(
    async (
      id: string,
      decision: ReviewDecision,
    ) => {
      const annotation = await annotationsDatabase.getById(id);
      if (!annotation) throw new Error("Annotation not found");

      if (annotation.type !== AnnotationType.SUGGESTION) 
        throw new Error("Review is only available in suggestions");

      if (annotation.status !== AnnotationStatus.PENDING) 
        throw new Error("Suggestion has already been reviewed");

      setLoading(true);

      try {
        await annotationsDatabase.update({ ...annotation, status: decision });
        annotationEvents.notify();
      } finally {
        setLoading(false);
      }
    }, []
  );

  const approve = (id: string) => reviewSuggestion(id, AnnotationStatus.APPROVED);

  const reject = (id: string) => reviewSuggestion(id, AnnotationStatus.REJECTED);

  return {
    approve,
    reject,
    loading,
  };
}