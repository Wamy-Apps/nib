import * as api from "$lib/api";

const SAVE_DELAY_MS = 500;

class Library {
  notebooks = $state<string[]>([]);
  notes = $state<api.NoteMeta[]>([]);
  notebook = $state<string | null>(null);
  note = $state<string | null>(null);
  content = $state("");
  error = $state("");

  private dirty = false;
  private saveTimer: ReturnType<typeof setTimeout> | undefined;

  init() {
    return this.run(async () => {
      this.notebooks = await api.listNotebooks();
      if (this.notebooks.length > 0) {
        await this.openNotebook(this.notebooks[0]);
      }
    });
  }

  selectNotebook(name: string) {
    return this.run(() => this.openNotebook(name));
  }

  selectNote(name: string) {
    return this.run(() => this.openNote(name));
  }

  addNotebook(name: string) {
    return this.run(async () => {
      await api.createNotebook(name);
      this.notebooks = await api.listNotebooks();
      await this.openNotebook(name);
    });
  }

  addNote(name: string) {
    return this.run(async () => {
      if (!this.notebook) return;
      await api.createNote(this.notebook, name);
      this.notes = await api.listNotes(this.notebook);
      await this.openNote(name);
    });
  }

  edit(content: string) {
    this.content = content;
    this.dirty = true;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.run(() => this.flush()), SAVE_DELAY_MS);
  }

  private async openNotebook(name: string) {
    await this.flush();
    this.notes = await api.listNotes(name);
    this.notebook = name;
    this.note = null;
    this.content = "";
  }

  private async openNote(name: string) {
    await this.flush();
    if (!this.notebook) return;
    this.content = await api.readNote(this.notebook, name);
    this.note = name;
  }

  private async flush() {
    clearTimeout(this.saveTimer);
    const { notebook, note, content } = this;
    if (!this.dirty || !notebook || !note) return;
    this.dirty = false;
    await api.saveNote(notebook, note, content);
    this.notes = await api.listNotes(notebook);
  }

  private async run(action: () => Promise<void>) {
    try {
      this.error = "";
      await action();
    } catch (e) {
      this.error = String(e);
    }
  }
}

export const library = new Library();