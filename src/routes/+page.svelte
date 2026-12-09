<script lang="ts">
  import { getCurrentWindow } from "@tauri-apps/api/window";
  import { onMount } from "svelte";
  import Editor from "$lib/components/Editor.svelte";
  import NoteList from "$lib/components/NoteList.svelte";
  import Sidebar from "$lib/components/Sidebar.svelte";
  import { library } from "$lib/library.svelte";

  onMount(() => {
    library.init();

    const win = getCurrentWindow();
    const unlisten = win.onCloseRequested(async (event) => {
      event.preventDefault();
      try {
        await library.flush();
      } finally {
        await win.destroy();
      }
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  });
</script>

<div class="app">
  <Sidebar />
  <NoteList />
  <Editor />
</div>

{#if library.error}
  <p class="error" role="alert">{library.error}</p>
{/if}