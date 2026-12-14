import { useCallback, useEffect, useState } from "react";
import type { PageViewport } from "pdfjs-dist";

import {
  AnnotationType,
  type HighlightColor,
} from "@infrastructure/database/PdfAnnotation";

import { useKeyboardCommand } from "@hooks/useKeyboardCommand";
import { useCreateAnnotation } from "@hooks/useCreateAnnotation";

import { CommentButton } from "./buttons/CommentButton";
import { HighlightButton } from "./buttons/HighlightButton";
import { UnderlineButton } from "./buttons/UnderlineButton";
import { StrikethroughButton } from "./buttons/StrikethroughButton";
import { SuggestionButton } from "./buttons/SuggestionButton";

import "@components/toolbar/SelectionToolbar.css";

export type TextSelection = {
  text: string;
  range: Range;
  rects: DOMRect[];
};

type SelectionToolbarProps = {
  pageNumber: number;
  viewport: PageViewport;
  textLayerRef: React.RefObject<HTMLDivElement | null>;
};

export const SelectionToolbar: React.FC<SelectionToolbarProps> = ({
  pageNumber,
  viewport,
  textLayerRef,
}) => {
  const [selection, setSelection] = useState<TextSelection | null>(null);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const { createAnnotation } = useCreateAnnotation({
    pageNumber,
    viewport,
    textLayerRef,
  });

  // Detect text selection.
  useEffect(() => {
    const updateSelection = () => {
      const currentSelection = window.getSelection();
      const textLayer = textLayerRef.current;

      if (
        !currentSelection ||
        currentSelection.isCollapsed ||
        !currentSelection.rangeCount ||
        !textLayer
      ) {
        setSelection(null);
        return;
      }

      const range = currentSelection.getRangeAt(0);

      if (!textLayer.contains(range.commonAncestorContainer)) {
        setSelection(null);
        return;
      }

      const text = currentSelection.toString().trim();

      if (!text) {
        setSelection(null);
        return;
      }

      const rects = Array.from(range.getClientRects()).filter(
        (rect) => rect.width > 0 && rect.height > 0
      );

      if (!rects.length) {
        setSelection(null);
        return;
      }

      setSelection({
        text,
        range: range.cloneRange(),
        rects,
      });

      // Position toolbar above the selection.
      const left = Math.min(...rects.map((rect) => rect.left));
      const right = Math.max(...rects.map((rect) => rect.right));

      const centerX = (left + right) / 2;
      const top = Math.min(...rects.map((rect) => rect.top));

      setPosition({
        x: Math.max(
          160,
          Math.min(window.innerWidth - 160, centerX)
        ),
        y: Math.max(12, top - 12),
      });
    };

    document.addEventListener("selectionchange", updateSelection);

    return () => {
      document.removeEventListener("selectionchange", updateSelection);
    };
  }, [textLayerRef]);

  // Hide toolbar when scrolling.
  useEffect(() => {
    const scrollContainer = textLayerRef.current?.closest(
      ".pdf-document"
    );

    const handleScroll = () => {
      setSelection(null);
      window.getSelection()?.removeAllRanges();
    };

    scrollContainer?.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      scrollContainer?.removeEventListener("scroll", handleScroll);
    };
  }, [textLayerRef]);

  // Handle annotation actions.
  const handleAnnotationAction = useCallback(
    async (type: AnnotationType, color?: HighlightColor) => {
      if (!selection) return;

      console.log("go")

      const annotation = await createAnnotation({
        type,
        color,
      });

      console.log(annotation)

      if (annotation) setSelection(null);
    },
    [
      selection,
      createAnnotation,
    ]
  );

  useKeyboardCommand({
    onCommand: handleAnnotationAction,
  });

  if (!selection) return null;

  return (
    <div
      className="selection-toolbar"
      style={{
        position: "fixed",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -100%)",
      }}
      onMouseDown={(event) => event.preventDefault()}
    >
      <SuggestionButton
        handleAction={handleAnnotationAction}
      />
      <CommentButton
        handleAction={handleAnnotationAction}
      />

      <div className="toolbar-divider" />

      <HighlightButton
        onHighlight={(color) =>
          handleAnnotationAction(AnnotationType.HIGHLIGHT, color)
        }
      />

      <div className="toolbar-divider" />

      <UnderlineButton
        handleAction={handleAnnotationAction}
      />

      <StrikethroughButton
        handleAction={handleAnnotationAction}
      />
    </div>
  );
};