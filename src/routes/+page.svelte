<script lang="ts">
  import { onMount } from "svelte";
  import Editor from "$lib/components/Editor.svelte";
  import NoteList from "$lib/components/NoteList.svelte";
  import Sidebar from "$lib/components/Sidebar.svelte";
  import { library } from "$lib/library.svelte";

  onMount(() => {
    library.init();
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