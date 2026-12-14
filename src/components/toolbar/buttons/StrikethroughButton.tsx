import { AnnotationType } from "@infrastructure/database/PdfAnnotation";

import StrikethroughIcon from "@assets/strikethrough.svg?react";

type StrikethroughButtonProps = {
  handleAction: (type: AnnotationType) => void;
}

export const StrikethroughButton: React.FC<StrikethroughButtonProps> = ({ handleAction }) => {
  return (
    <button
      type="button"
      title="Strike through"
      aria-label="Strike through"
      onClick={() => handleAction(AnnotationType.STRIKETHROUGH)}
    >
      <StrikethroughIcon />
    </button>
  );
}
