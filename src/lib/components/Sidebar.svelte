<script lang="ts">
  import { library } from "$lib/library.svelte";
  import NewItem from "./NewItem.svelte";
  import NotebookIcon from "./NotebookIcon.svelte";
</script>

<aside class="pane rail">
  <header>
    <NewItem placeholder="New notebook" onsubmit={(name) => library.addNotebook(name)} />
  </header>
  <ul>
    {#each library.notebooks as name (name)}
      <li>
        <button
          class="notebook"
          class:selected={name === library.notebook}
          title={name}
          aria-label={name}
          onclick={() => library.selectNotebook(name)}
        >
          <NotebookIcon size={24} />
        </button>
      </li>
    {/each}
  </ul>
</aside>