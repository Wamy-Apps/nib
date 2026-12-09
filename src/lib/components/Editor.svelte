<script lang="ts">
  import { library } from "$lib/library.svelte";
  import MarkdownEditor from "./MarkdownEditor.svelte";
</script>

<main class="editor">
  {#if library.note}
    <h1>{library.note}</h1>
    {#key library.note}
      <MarkdownEditor value={library.content} onchange={(text) => library.edit(text)} />
    {/key}
  {:else}
    <p class="empty">Select or create a note</p>
  {/if}
</main>