<!-- src/lib/TodoForm.svelte -->
<script lang="ts">
  import { todos } from '../store/todos';
  let title = '';

  async function submit() {
    if (!title.trim()) return;
    await todos.add(title.trim());
    title = '';
  }
</script>

<form on:submit|preventDefault={submit} class="entry-form">
  <input
    class="mono"
    bind:value={title}
    placeholder="LOG NEW ITEM…"
    aria-label="New todo title"
  />
  <button type="submit">Add to manifest</button>
</form>

<style>
  .entry-form {
    display: flex;
    gap: 0.6rem;
    margin-bottom: 1.5rem;
  }
  input {
    flex: 1;
    background: transparent;
    border: 1px solid var(--ink-line);
    color: var(--paper);
    padding: 0.7rem 0.9rem;
    font-size: 0.85rem;
    border-radius: 2px;
  }
  input::placeholder { color: rgba(237,234,225,0.35); }
  input:focus-visible { outline: 2px solid var(--brass); outline-offset: 1px; }
  button {
    background: var(--brass);
    color: var(--ink);
    border: none;
    padding: 0 1.1rem;
    font-weight: 500;
    border-radius: 2px;
    cursor: pointer;
  }
  button:focus-visible { outline: 2px solid var(--paper); outline-offset: 2px; }
</style>