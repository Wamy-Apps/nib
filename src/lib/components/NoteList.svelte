<script lang="ts">
  import { library } from "$lib/library.svelte";
  import NewItem from "./NewItem.svelte";

  const dateFormat = new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
</script>

<section class="pane notes">
  <header>
    {#if library.notebook}
      <NewItem placeholder="New note" onsubmit={(name) => library.addNote(name)} />
    {:else}
      <span class="header-spacer"></span>
    {/if}
    <h2>{library.notebook ?? "Notes"}</h2>
    <span class="header-spacer"></span>
  </header>
  <ul>
    {#each library.notes as note (note.name)}
      <li>
        <button
          class="row"
          class:selected={note.name === library.note}
          onclick={() => library.selectNote(note.name)}
        >
          <span class="title">{note.name}</span>
          <span class="date">{dateFormat.format(note.modified * 1000)}</span>
        </button>
      </li>
    {/each}
  </ul>
</section>