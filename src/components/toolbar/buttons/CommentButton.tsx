import { AnnotationType } from "@infrastructure/database/PdfAnnotation";
import CommentIcon from "@assets/comment.svg?react";

type CommentButtonProps = {
  handleAction: (type: AnnotationType) => void;
};

export const CommentButton: React.FC<CommentButtonProps> = ({
  handleAction,
}) => {
  return (
    <button
      type="button"
      title="Add comment"
      aria-label="Add comment"
      onClick={() => handleAction(AnnotationType.COMMENT)}
    >
      <CommentIcon />
    </button>
  );
};