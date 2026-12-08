import { invoke } from "@tauri-apps/api/core";

export type NoteMeta = { name: string; modified: number };

export const listNotebooks = () => invoke<string[]>("list_notebooks");

export const createNotebook = (notebook: string) =>
  invoke<void>("create_notebook", { notebook });

export const listNotes = (notebook: string) =>
  invoke<NoteMeta[]>("list_notes", { notebook });

export const createNote = (notebook: string, note: string) =>
  invoke<void>("create_note", { notebook, note });

export const readNote = (notebook: string, note: string) =>
  invoke<string>("read_note", { notebook, note });

export const saveNote = (notebook: string, note: string, content: string) =>
  invoke<void>("save_note", { notebook, note, content });