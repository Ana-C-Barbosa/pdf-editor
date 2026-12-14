# PDF Annotation Application

A PDF viewer and annotation application built with **React, TypeScript, and PDF.js**. It allows users to read PDF documents, select text, create annotations, review suggested changes, and manage annotations through an interactive sidebar.

## How to Use

### 1. Select Text

- Click and drag over the PDF text you want to annotate.
- A contextual selection toolbar will appear.
- Choose the annotation action you want to perform.

### 2. Create Annotations

The application supports several annotation types:

| Annotation | How to Use |
|---|---|
| Comment | Select text and choose the comment action to add a comment. |
| Suggestion | Select text and propose a change. Suggestions require approval. |
| Highlight | Select text and choose a highlight color. |
| Underline | Select text and choose the underline action. |
| Strikethrough | Select text and choose the strikethrough action. |

### 3. Use Keyboard Shortcuts

You can also create annotations using keyboard shortcuts:

| Action | Windows / Linux | macOS |
|---|---|---|
| Underline | `Ctrl + U` | `⌘ + U` |
| Strikethrough | `Ctrl + Shift + X` | `⌘ + Shift + X` |
| Highlight | `Ctrl + Shift + H` | `⌘ + Shift + H` |

### 4. Manage Annotations

Use the annotation sidebar to review and manage your annotations.

- Browse annotations associated with the document.
- Hover over a card to highlight the associated text in the PDF.
- Review annotation details and content.
- Delete annotations when they are no longer needed.

### 5. Review Suggestions

Suggestions propose changes to selected document text and require approval.

- Locate pending suggestions in the annotation sidebar.
- Review the suggested changes.
- Approve or reject suggestions according to your preference.

### 6. Annotation Persistence

Annotations are stored locally using IndexedDB.

- Annotations persist across page reloads.
- Annotation positions are stored using PDF page coordinates.
- Multiple annotation positions are supported, including selections spanning multiple lines and pages.

**Note:** Annotation storage is browser-local. Annotations are not automatically synchronized across devices or browsers.

## Features

### 1. PDF Viewer

- PDF rendering using PDF.js (`pdfjs-dist`).
- Canvas-based page rendering with device pixel ratio support.
- Text layer rendering for text selection and interaction.
- Page zoom and scrolling.
- Support for PDF page coordinates and viewport transformations.

### 2. Annotations

The application supports multiple annotation types:

| Type | Description | Approval Required |
|---|---|---|
| Comment | Add comments to selected text. | No |
| Suggestion | Propose changes to selected text. | Yes |
| Highlight | Highlight selected text. | No |
| Underline | Underline selected text. | No |
| Strikethrough | Strike through selected text. | No |

Highlights support multiple colors:

- Yellow
- Red
- Green

### 3. Annotation Management

- Persistent annotation storage using IndexedDB.
- Create and delete annotations.
- Approve or reject suggestions.
- Track annotation status and history.
- Store annotation coordinates across multiple pages.
- Support annotations spanning multiple text lines.

### 4. Interactive Annotation Sidebar

- Display annotation cards alongside the PDF.
- Position cards relative to their corresponding PDF text.
- Navigate to annotations by clicking their cards.
- Highlight corresponding PDF text when hovering over a card.
- Display annotation information, including timestamps and content.
- Review pending suggestions.

### 5. Selection Toolbar

- Contextual toolbar displayed when selecting PDF text.
- Create comments, highlights, underlines, and strikethroughs.
- Select highlight colors.
- Keyboard shortcuts for annotation actions.
- Automatically hide the toolbar when scrolling.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | UI and component architecture |
| TypeScript | Static typing |
| Vite | Development server and build tooling |
| PDF.js | PDF document rendering and text extraction |
| IndexedDB | Local annotation persistence |
| React Hooks | Encapsulated application logic and state management |

## Architecture

The application separates PDF rendering, annotation management, persistence, and UI interactions.

### 1. PDF Rendering

PDF.js is responsible for retrieving and rendering PDF pages.

Each page consists of three visual layers:

- **Canvas:** Displays the original PDF page.
- **Annotation Layer:** Displays highlights, underlines, strikethroughs, and other visual annotations.
- **Text Layer:** Provides selectable text and interaction with the PDF content.

The `usePdfPage` hook encapsulates:

- Page retrieval.
- Viewport creation.
- Canvas rendering.
- Text layer rendering.
- Resource cleanup.

### 2. Annotation Creation

The `useCreateAnnotation` hook encapsulates the annotation creation workflow.

The process involves:

1. Retrieving the current text selection.
2. Extracting the selected text.
3. Obtaining the selection rectangles.
4. Converting browser coordinates into PDF coordinates.
5. Creating the annotation.
6. Persisting the annotation in IndexedDB.
7. Updating the application state.

Annotations store their positions as an array, allowing a selection to span multiple lines and pages.

### 3. Annotation Persistence

IndexedDB is used to persist annotations locally.

Annotations are independent of the PDF rendering lifecycle and can be retrieved, created, updated, and deleted through dedicated hooks.

Suggestions have an additional approval workflow because they propose changes to the document content.

### 4. Annotation Interaction

The annotation sidebar and annotation layer share selection state.

This allows users to:

- Hover over a sidebar card to highlight its corresponding PDF text.
- Select an annotation card to navigate to its location.
- Interact with annotations directly in the PDF.
- Review and manage suggestions.

## Data Model

An annotation contains information about its type, selected text, content, status, and position.

### Annotation Position

A simplified position model:

```ts
type AnnotationPosition = {
  x: number;
  y: number;
  width: number;
  height: number;
  pageNumber: number;
};

type PdfAnnotation = {
  id: string;
  type: AnnotationType;
  selectedText: string;
  position: AnnotationPosition[];
  createdAt: number;
  deletedAt?: number;
};
```

Additional properties depend on the annotation type, such as comment content, highlight color, or suggested changes.

## Getting Started

### Requirements

- Node.js
- npm

### Installation

Clone the repository:
```bash
git clone https://github.com/Ana-C-Barbosa/pdf-editor.git
cd pdf-editor
```

Install dependencies:
```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:
```bash
npm run build
```

## Keyboard Shortcuts

The application supports the following keyboard shortcuts for annotation actions:

| Action | Windows / Linux | macOS |
|---|---|---|
| Underline | `Ctrl + U` | `⌘ + U` |
| Strikethrough | `Ctrl + Shift + X` | `⌘ + Shift + X` |
| Highlight | `Ctrl + Shift + H` | `⌘ + Shift + H` |

**Note:** Keyboard shortcuts are disabled when the user is typing in a textarea.

### Future Improvements
Potential improvements include:

* Exporting annotated PDFs with annotations embedded in the document.
* Importing and exporting annotation data
* Synchronizing annotations across devices.
* Collaborative annotation and real-time updates.
* Annotation history and undo/redo.
* Advanced suggestion workflows.
* Search and filtering annotations.
* Improved handling of overlapping sidebar cards.
* Support for additional PDF annotation types.
* Fully document everything.
* Add unit tests and and-to-end tests to ensure the application has a high test coverage.
