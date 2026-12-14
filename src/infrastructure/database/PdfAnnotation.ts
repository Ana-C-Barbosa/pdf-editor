export enum AnnotationType {
  SUGGESTION = 'suggestion',
  COMMENT = 'comment',
  UNDERLINE = 'underline',
  HIGHLIGHT = 'highlight',
  STRIKETHROUGH = 'strikethrough',
};

type AnnotationPosition = {
  x: number;
  y: number;
  width: number;
  height: number;
  pageNumber: number;
}

export enum AnnotationStatus {
  APPROVED = 'approved',
  PENDING = 'pending',
  REJECTED = 'rejected',
};

export interface BaseAnnotation {
  id: string;
  position: AnnotationPosition[];
  selectedText: string;
  createdAt: number;
  author: string;
}

export enum HighlightColor {
  YELLOW = 'yellow',
  RED = 'red',
  GREEN = 'green',
};

type HighlightAnnotation = BaseAnnotation & {
  type: AnnotationType.HIGHLIGHT;
  color: HighlightColor;
}

type TextFormattingAnnotation = BaseAnnotation & {
  type: AnnotationType.UNDERLINE | AnnotationType.STRIKETHROUGH;
}

type CommentAnnotation = BaseAnnotation & {
  type: AnnotationType.COMMENT;
  text: string;
  ready: boolean;
}

export type SuggestionAnnotation = BaseAnnotation & {
  type: AnnotationType.SUGGESTION;
  text: string;
  ready: boolean;
  status: AnnotationStatus;
}

export type PdfAnnotation = HighlightAnnotation | TextFormattingAnnotation | CommentAnnotation | SuggestionAnnotation;