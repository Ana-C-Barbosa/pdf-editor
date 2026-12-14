import { openDB, type DBSchema } from "idb";
import type { PdfAnnotation } from "@infrastructure/database/PdfAnnotation";

interface PdfAnnotationsDatabase extends DBSchema {
  annotations: {
    key: string;
    value: PdfAnnotation;
    indexes: {
      "by-page": [string, number];
      "by-type": [string, string];
      "by-status": [string, string];
    };
  };
}

export const databasePromise = openDB<PdfAnnotationsDatabase>(
  "pdf-editor",
  1,
  {
    upgrade(db) {
      const store = db.createObjectStore(
        "annotations",
        { keyPath: "id" }
      );

      store.createIndex(
        "by-page",
        ["documentId", "position.pageNumber"]
      );

      store.createIndex(
        "by-type",
        ["documentId", "type"]
      );

      store.createIndex(
        "by-status",
        ["documentId", "status"]
      );
    },
  }
);

export const annotationsDatabase = {
  async add(annotation: PdfAnnotation) {
    const database = await databasePromise;
    return database.add("annotations", annotation);
  },

  async update(annotation: PdfAnnotation) {
    const database = await databasePromise;
    return database.put("annotations", annotation);
  },

  async getAll() {
    const database = await databasePromise;
    return database.getAll("annotations");
  },

  async getById(id: string) {
    const database = await databasePromise;
    return database.get("annotations", id);
  },

  async getByPage(
    documentId: string,
    pageNumber: number
  ) {
    const database = await databasePromise;

    return database.getAllFromIndex(
      "annotations",
      "by-page",
      [documentId, pageNumber]
    );
  },

  async getPendingSuggestions(documentId: string) {
    const database = await databasePromise;

    const annotations = await database.getAllFromIndex(
      "annotations",
      "by-status",
      [documentId, "pending"]
    );

    return annotations.filter(
      (annotation) => annotation.type === "suggestion"
    );
  },

  async delete(id: string) {
    const database = await databasePromise;
    return database.delete("annotations", id);
  },
};
