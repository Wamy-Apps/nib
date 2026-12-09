<script lang="ts">
  import { library } from "$lib/library.svelte";
</script>

<main class="editor">
  {#if library.note}
    <h1>{library.note}</h1>
    <textarea
      value={library.content}
      oninput={(e) => library.edit(e.currentTarget.value)}
    ></textarea>
  {:else}
    <p class="empty">Select or create a note</p>
  {/if}
</main>