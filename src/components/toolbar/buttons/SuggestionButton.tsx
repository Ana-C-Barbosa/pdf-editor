import { AnnotationType } from "@infrastructure/database/PdfAnnotation";
import SuggestionIcon from "@assets/suggestion.svg?react";

type SuggestionButtonProps = {
  handleAction: (type: AnnotationType) => void;
};

export const SuggestionButton: React.FC<SuggestionButtonProps> = ({
  handleAction,
}) => {
  return (
    <button
      type="button"
      title="Add suggestion"
      aria-label="Add suggestion"
      onClick={() => handleAction(AnnotationType.SUGGESTION)}
    >
      <SuggestionIcon />
    </button>
  );
};