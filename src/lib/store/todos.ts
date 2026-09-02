// src/lib/todos.ts
import { writable } from 'svelte/store';
import type { Todo } from '../types/types';
import * as db from '../db/todoDB';

export const TODO_LIMIT = db.TODO_LIMIT; // Export the limit constant for use in components

function createTodoStore() {
  const { subscribe, set } = writable<Todo[]>([]);

  async function refresh() {
    const todos = await db.fetchTodos();
    set(todos);
  }

  return {
    subscribe,
    refresh,
    async add(title: string): Promise<{ok: boolean; reason?: string}> {
      const count = await db.getTodoLimit();
      if (count >= db.TODO_LIMIT){
        return { ok: false, reason: `limit reached -max ${db.TODO_LIMIT} todos` };
      }
      await db.addTodo(title);
      await refresh();

      return { ok: true };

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