// src/lib/todos.ts
import { writable } from 'svelte/store';
import type { Todo } from '../types/types';
import * as db from '../db/todoDB';

function createTodoStore() {
  const { subscribe, set } = writable<Todo[]>([]);

  async function refresh() {
    const todos = await db.fetchTodos();
    set(todos);
  }

  return {
    subscribe,
    refresh,
    async add(title: string) {
      await db.addTodo(title);
      await refresh();
    },
    async toggle(id: number, done: boolean) {
      await db.toggleTodo(id, !done);
      await refresh();
    },
    async remove(id: number) {
      await db.deleteTodo(id);
      await refresh();
    }
  };
}

export const todos = createTodoStore();