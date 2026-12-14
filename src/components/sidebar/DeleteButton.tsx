import { useDeleteAnnotation } from "@hooks/useDeleteAnnotation";
import DeleteIcon from "@assets/trash.svg?react";

type CommentButtonProps = {
  id: string;
}

export const DeleteButton: React.FC<CommentButtonProps> = ({ id }) => {
  const { deleteAnnotation } = useDeleteAnnotation();

  return (
    <button
      type="button"
      title="Delete comment"
      aria-label="Delete comment"
      className="button delete"
      onClick={() => deleteAnnotation(id)}
    >
      <DeleteIcon />
    </button>
  );
};