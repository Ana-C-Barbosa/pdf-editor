import { useState } from "react";
import {
  AnnotationStatus,
  AnnotationType,
  type PdfAnnotation,
} from "@infrastructure/database/PdfAnnotation";
import { useDeleteAnnotation } from "@hooks/useDeleteAnnotation";
import { DeleteButton } from "@components/sidebar/DeleteButton";
import { useReviewSuggestion } from "@hooks/useReviewSuggestion";
import { useUpdateAnnotation } from "@hooks/useUpdateAnnotation";

type AnnotationCardProps = {
  annotation: PdfAnnotation;
  hoveredAnnotationId: string | null;
  onHoverAnnotation: (id: string) => void;
};

export const AnnotationCard: React.FC<AnnotationCardProps> = ({
  annotation,
  hoveredAnnotationId,
  onHoverAnnotation,
}) => {

  const { updateAnnotation } = useUpdateAnnotation();
  const { deleteAnnotation } = useDeleteAnnotation();
  const { approve, reject } = useReviewSuggestion();

  const [textarea, setTextarea] = useState<string>('');

  const isHovered = (hoveredAnnotationId !== null) && (hoveredAnnotationId === annotation.id);

  const top = Math.min(
    ...annotation.position.map((p) => p.y)
  );

  const isSuggestion = annotation.type === AnnotationType.SUGGESTION;
  const isPendingSuggestion = isSuggestion && annotation.status === AnnotationStatus.PENDING;
  const isComment = annotation.type === AnnotationType.COMMENT;
  const isAnnotationReady = (isComment || isSuggestion) && annotation.ready;

  const renderAnnotationStatus = () => {
    if (!isSuggestion) return null;
    return (
      <span className={`annotation-status label ${annotation.status}`}>
        {annotation.status}
      </span>
    )
  }

  const renderAuthor = () => {
    return (
      <span className="annotation-author">{annotation.author}</span>
    )
  }

  const renderDate = () => {
    const date = new Date(annotation.createdAt);
    const padding = (value: number) => String(value).padStart(2, "0");
    const day = padding(date.getDate());
    const month = padding(date.getMonth() + 1);
    const year = date.getFullYear();
    const hour = padding(date.getHours());
    const minutes = padding(date.getMinutes());
    return (
      <span className="annotation-author">{`${day}-${month}-${year} ${hour}:${minutes}`}</span>
    )
  }

  const renderOriginalText = () => {
    if (!isSuggestion) return null;
    return (
      <span className="original-text">{annotation.selectedText}</span>
    )
  }

  const renderComment = () => {
    if (!isComment || !isAnnotationReady) return null;
    return (
      <span className="comment">{annotation.text}</span>
    )
  }

  const renderSuggestionText = () => {
    if (!isSuggestion || !isAnnotationReady) return null;
    return (
      <span className="suggestion-text">{annotation.text}</span>
    )
  }

  const renderTextarea = () => {
    if (!isSuggestion && !isComment) return null;
    if (isAnnotationReady) return null;
    return (
      <textarea className="textarea" rows={6} value={textarea} onChange={(event) => setTextarea(event.target.value)}>
        {textarea}
      </textarea>
    )
  }

  const onClickCancel = () => {
    if (isSuggestion && isAnnotationReady) {
      reject(annotation.id);
      return;
    }
    deleteAnnotation(annotation.id)
  };

  const onClickAdd = () => {
    if (isSuggestion && isAnnotationReady) {
      approve(annotation.id);
      return;
    }
    updateAnnotation({ id: annotation.id, text: textarea })
  };

  const renderCardActions = () => {
    if (!isComment && !isSuggestion) return null;
    if (isComment && isAnnotationReady) return null;
    if (isSuggestion && !isPendingSuggestion) return null;
    return (
      <div
        className="annotation-card-actions"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="button cancel" type="button" onClick={onClickCancel}>
          {`${!isAnnotationReady ? 'CANCEL' : 'REJECT'}`}
        </button>
        <button className="button add" type="button" onClick={onClickAdd}>
          {`${!isAnnotationReady ? 'ADD' : 'APPROVE'}`}
        </button>
      </div>
    )
  }

  return (
    <div
      className={`annotation-card ${annotation.type} ${isHovered ? 'hovered' : ''}`}
      style={{ top: top }}
      onMouseEnter={() => onHoverAnnotation(annotation.id)}
      onMouseLeave={() => onHoverAnnotation(annotation.id)}
    >
      <div className="annotation-card-header">
        <div className="labels">
          <span className="annotation-type label">
            {annotation.type}
          </span>
          {renderAnnotationStatus()}
        </div>
        <DeleteButton id={annotation.id} />
      </div>

      <div className="annotation-card-content">
        <div className="author-and-date">
          {renderAuthor()} | {renderDate()}
        </div>
        {renderOriginalText()}
        {renderComment()}
        {renderSuggestionText()}
        {renderTextarea()}
      </div>
      

      {renderCardActions()}
    </div>
  );
};