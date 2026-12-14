import { useEffect } from "react";
import { AnnotationType } from "@infrastructure/database/PdfAnnotation";

interface UseKeyboardCommandOptions {
  onCommand: (type: AnnotationType) => void;
  enabled?: boolean;
}

export const useKeyboardCommand = ({
  onCommand,
  enabled = true,
}: UseKeyboardCommandOptions) => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      if (
        target?.closest(
          'input, textarea, select, [contenteditable="true"]'
        )
      ) {
        return;
      }

      const modifier = event.ctrlKey || event.metaKey;

      if (!modifier) return;

      let type: AnnotationType | null = null

      switch (event.key.toLowerCase()) {
        case "u":
            type = AnnotationType.UNDERLINE;
          break;

        case "x":
          if (event.shiftKey)
            type = AnnotationType.STRIKETHROUGH;
          break;

        case "h":
          if (event.shiftKey)
            type = AnnotationType.HIGHLIGHT;
          break;

        case "m":
          if (event.altKey)
            type = AnnotationType.COMMENT ;
          break;
      }

      if (!type) return;

      event.preventDefault();
      onCommand(type);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onCommand, enabled]);
}
