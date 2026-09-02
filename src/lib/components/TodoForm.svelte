<script lang="ts">
  import { todos, TODO_LIMIT } from '../store/todos';

  let title = '';
  let error = '';
  let count = 0;

  todos.subscribe((list) => (count = list.length));

  async function submit() {
    if (!title.trim()) return;

    const result = await todos.add(title.trim());
    if (!result.ok) {
      error = result.reason ?? 'Could not add item';
      setTimeout(() => (error = ''), 3000);
      return;
    }

    title = '';
    error = '';
  }

  $: atLimit = count >= TODO_LIMIT;
</script>

<form on:submit|preventDefault={submit} class="entry-form">
  <input
    class="mono"
    bind:value={title}
    placeholder={atLimit ? 'MANIFEST FULL' : 'LOG NEW ITEM…'}
    aria-label="New todo title"
    disabled={atLimit}
  />
  <button type="submit" disabled={atLimit}>Add to manifest</button>
</form>

<div class="meta mono">
  <span class:warn={atLimit}>{count} / {TODO_LIMIT}</span>
  {#if error}<span class="error">{error}</span>{/if}
</div>

<style>
  .entry-form {
    display: flex;
    gap: 0.6rem;
    margin-bottom: 0.5rem;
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
  input:disabled { opacity: 0.4; cursor: not-allowed; }

  button {
    background: var(--brass);
    color: var(--ink);
    border: none;
    padding: 0 1.1rem;
    font-weight: 500;
    border-radius: 2px;
    cursor: pointer;
  }
  button:disabled {
    background: var(--ink-line);
    color: rgba(237,234,225,0.4);
    cursor: not-allowed;
  }
  button:focus-visible { outline: 2px solid var(--paper); outline-offset: 2px; }

  .meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.68rem;
    letter-spacing: 0.05em;
    color: rgba(237,234,225,0.4);
    margin-bottom: 1.5rem;
  }
  .meta .warn { color: var(--danger); }
  .meta .error { color: var(--danger); }
</style>