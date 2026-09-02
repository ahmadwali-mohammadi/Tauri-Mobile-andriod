<!-- src/lib/TodoList.svelte -->
<script lang="ts">
  import { todos } from '../store/todos';
  import TodoItem from './TodoItem.svelte';
</script>

{#if $todos.length === 0}
  <p class="empty mono">MANIFEST EMPTY — LOG YOUR FIRST ITEM ABOVE</p>
{:else}
  <div class="manifest">
    {#each $todos as todo (todo.id)}
      <TodoItem {todo} />
    {/each}
  </div>
{/if}

<style>
  .manifest { border-top: 1px solid var(--ink-line); }
  .empty {
    opacity: 0.4;
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    padding: 2rem 0;
    text-align: center;
  }
</style>