<script lang="ts">
  import { library } from "$lib/library.svelte";
  import NewItem from "./NewItem.svelte";
</script>

<aside class="pane">
  <header>
    <h2>Notebooks</h2>
    <NewItem placeholder="New notebook" onsubmit={(name) => library.addNotebook(name)} />
  </header>
  <ul>
    {#each library.notebooks as name (name)}
      <li>
        <button
          class="row"
          class:selected={name === library.notebook}
          onclick={() => library.selectNotebook(name)}
        >
          <span class="title">{name}</span>
        </button>
      </li>
    {/each}
  </ul>
</aside>