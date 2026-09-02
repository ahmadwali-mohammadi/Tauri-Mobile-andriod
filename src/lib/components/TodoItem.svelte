<script lang="ts">
  import type { Todo } from '../types/types';
  import { todos, TODO_LIMIT } from '../store/todos';
  let title = '';
  let error ='';
  let count =0;

  todos.subscribe((list) => (count = list.length));
  
  async function submit(){
    if(!title.trim()) return;
    const result = await todos.add(title.trim());

    if(!result.ok){
      error = result.reason || 'Could not add item';
      setTimeout(() => (error = ''), 3000);
      return;
    }

    title='';
    error='';
  }
  export let todo: Todo;
</script>

<div class="ticket" class:cleared={todo.done}>
  <span class="ticket-id mono">#{String(todo.id).padStart(4, '0')}</span>

  <button
    class="stamp mono"
    on:click={() => todos.toggle(todo.id, todo.done)}
    aria-pressed={todo.done}
  >
    {todo.done ? 'CLEARED' : 'PENDING'}
  </button>

  <span class="ticket-title">{todo.title}</span>

  <button class="void-btn" on:click={() => todos.remove(todo.id)} aria-label="Delete">
    ✕
  </button>
</div>

<style>
  .ticket {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.9rem 1rem;
    border-left: 2px dashed var(--brass);
    border-bottom: 1px solid var(--ink-line);
    transition: opacity 0.2s ease;
  }

  .ticket-id {
    font-size: 0.75rem;
    color: var(--brass);
    opacity: 0.8;
  }

  .stamp {
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    padding: 0.25rem 0.6rem;
    border: 1px solid var(--brass);
    border-radius: 2px;
    background: transparent;
    color: var(--brass);
    cursor: pointer;
    white-space: nowrap;
  }

  .ticket.cleared .stamp {
    color: var(--sage);
    border-color: var(--sage);
  }

  .ticket-title {
    flex: 1;
    font-size: 0.95rem;
  }

  .ticket.cleared .ticket-title {
    color: var(--sage);
    text-decoration: line-through;
    text-decoration-color: rgba(107,143,113,0.5);
  }

  .void-btn {
    background: none;
    border: none;
    color: var(--paper);
    opacity: 0.3;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .void-btn:hover { opacity: 1; color: var(--danger); }

  .stamp:focus-visible,
  .void-btn:focus-visible {
    outline: 2px solid var(--brass);
    outline-offset: 2px;
  }
</style>