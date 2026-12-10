<script lang="ts">
  let { size = 20 }: { size?: number } = $props();
</script>

<svg class="notebook-icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
  <rect x="4" y="2" width="16" height="20" rx="3" fill="currentColor" />
  <g fill="#fff" opacity="0.9">
    <circle cx="8" cy="7" r="1.1" />
    <circle cx="8" cy="12" r="1.1" />
    <circle cx="8" cy="17" r="1.1" />
  </g>
  <g stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.6">
    <line x1="12" y1="7" x2="16.5" y2="7" />
    <line x1="12" y1="12" x2="16.5" y2="12" />
    <line x1="12" y1="17" x2="15" y2="17" />
  </g>
</svg>