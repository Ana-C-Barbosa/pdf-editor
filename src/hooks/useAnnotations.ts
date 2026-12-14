import { useCallback, useEffect, useState } from "react";
import { annotationsDatabase } from "@infrastructure/database/PdfAnnotationsDatabase";
import { annotationEvents } from "@infrastructure/database/AnnotationEvents";
import { type PdfAnnotation } from "@infrastructure/database/PdfAnnotation";

export const useAnnotations = () => {
  const [annotations, setAnnotations] = useState<PdfAnnotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const result = await annotationsDatabase.getAll();
      setAnnotations(result);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = annotationEvents.subscribe(refresh);

    refresh();

    return unsubscribe;
  }, [refresh]);

  return {
    annotations,
    loading,
    error,
    refresh,
  };
}