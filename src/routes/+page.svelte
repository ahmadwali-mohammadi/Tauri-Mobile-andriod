<!-- src/routes/+page.svelte -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { todos } from '../lib/store/todos';
  import TodoForm from '../lib/components/TodoForm.svelte';
  import TodoList from '../lib/components/TodoList.svelte';

  onMount(() => {
    todos.refresh(); // ← first call into db.ts, populates the store
  });
</script>

<main class="app-shell">
  <h1 class="app-title">Manifest</h1>
  <p class="app-subtitle">Task tracking log</p>

  <TodoForm />
  <TodoList />
</main>