
import { AnnotationType } from "@infrastructure/database/PdfAnnotation";
import UnderlineIcon from "@assets/underline.svg?react";

type UnderlineButtonProps = {
  handleAction: (type: AnnotationType) => void;
}

export const UnderlineButton: React.FC<UnderlineButtonProps> = ({ handleAction }) => {
  return (
    <button
      title="Underline"
      onClick={() => handleAction(AnnotationType.UNDERLINE)}
    >
      <UnderlineIcon />
    </button>
  );
}
