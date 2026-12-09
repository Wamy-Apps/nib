<script lang="ts">
  let {
    placeholder,
    onsubmit,
  }: { placeholder: string; onsubmit: (name: string) => void } = $props();

  let open = $state(false);
  let value = $state("");

  function close() {
    open = false;
    value = "";
  }

  function submit() {
    const name = value.trim();
    if (name) onsubmit(name);
    close();
  }

  function focus(node: HTMLInputElement) {
    node.focus();
  }
</script>

{#if open}
  <input
    class="new-item"
    {placeholder}
    bind:value
    use:focus
    onblur={close}
    onkeydown={(e) => {
      if (e.key === "Enter") submit();
      if (e.key === "Escape") close();
    }}
  />
{:else}
  <button class="icon-button" title={placeholder} onclick={() => (open = true)}>+</button>
{/if}