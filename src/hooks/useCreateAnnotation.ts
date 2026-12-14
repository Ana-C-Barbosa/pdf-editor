import { useCallback } from "react";
import type { PageViewport } from "pdfjs-dist";

import { annotationsDatabase } from "@infrastructure/database/PdfAnnotationsDatabase";
import { annotationEvents } from "@infrastructure/database/AnnotationEvents";
import {
    type BaseAnnotation,
    type PdfAnnotation,
    AnnotationStatus,
    AnnotationType,
    HighlightColor,
} from "@infrastructure/database/PdfAnnotation";

interface UseCreateAnnotationOptions {
    pageNumber: number;
    viewport: PageViewport;
    textLayerRef: React.RefObject<HTMLDivElement | null>;
}

interface CreateAnnotationOptions {
    type: AnnotationType;
    color?: HighlightColor;
    content?: string;
    suggestedText?: string;
}

export const useCreateAnnotation = ({
    pageNumber,
    viewport,
    textLayerRef,
}: UseCreateAnnotationOptions) => {
    const createAnnotation = useCallback(
        async ({
            type,
            color,
            content,
            suggestedText,
        }: CreateAnnotationOptions) => {
            const textLayer = textLayerRef.current;
            if (!textLayer) return null;

            const selection = window.getSelection();
            if (!selection || selection.isCollapsed) return null;

            const selectedText = selection.toString().trim();
            if (!selectedText) return null;

            const layerRect = textLayer.getBoundingClientRect();

            const rects = Array.from(
                selection.getRangeAt(0).getClientRects()
            )
                .filter((rect) => rect.width > 0 && rect.height > 0)
                .map((rect) => ({
                    x: rect.left - layerRect.left,
                    y: rect.top - layerRect.top,
                    width: rect.width,
                    height: rect.height,
                    pageNumber,
                }));
                
            const base: BaseAnnotation = {
                id: crypto.randomUUID(),
                selectedText,
                position: rects,
                createdAt: Date.now(),
                author: 'Anonymous author'
            };

            let annotation: PdfAnnotation;

            switch (type) {
                case AnnotationType.HIGHLIGHT:
                    annotation = {
                        ...base,
                        type: AnnotationType.HIGHLIGHT,
                        color: color ?? HighlightColor.YELLOW,
                    };
                    break;

                case AnnotationType.UNDERLINE:
                    annotation = {
                        ...base,
                        type: AnnotationType.UNDERLINE,
                    };
                    break;

                case AnnotationType.STRIKETHROUGH:
                    annotation = {
                        ...base,
                        type: AnnotationType.STRIKETHROUGH,
                    };
                    break;

                case AnnotationType.COMMENT:
                    annotation = {
                        ...base,
                        type: AnnotationType.COMMENT,
                        text: content ?? '',
                        ready: false,
                    };
                    break;

                case AnnotationType.SUGGESTION:
                    annotation = {
                        ...base,
                        type: AnnotationType.SUGGESTION,
                        status: AnnotationStatus.PENDING,
                        text: suggestedText ?? '',
                        ready: false,
                    };
                    break;

                default:
                    return null;
            }

            await annotationsDatabase.add(annotation);

            annotationEvents.notify();

            selection.removeAllRanges();

            return annotation;
        }, [pageNumber, viewport, textLayerRef]
    );

    return { createAnnotation };
}