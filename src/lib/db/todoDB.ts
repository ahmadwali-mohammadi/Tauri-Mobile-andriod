import Database from "@tauri-apps/plugin-sql";
import  type { Todo } from '../types/types';

let dbInstance: Database | null = null;

async function getDatabaseInstance(): Promise<Database> {
  if (!dbInstance) {
    dbInstance = await Database.load("sqlite:todo.db");
  }
  return dbInstance;
}

async function getDb(): Promise<Database> {
    if (!dbInstance) {
        dbInstance = await Database.load("sqlite:todo.db");
    }
    return dbInstance;
}

export async function fetchTodos(): Promise<Todo[]> {
  const db = await getDb();
   return await db.select<Todo[]>(
    'SELECT * FROM todos ORDER BY done ASC, priority DESC, id DESC'
  );;
}

export async function addTodo(title: string, priority = 0): Promise<void> {
  const db = await getDb();
  await db.execute(
    'INSERT INTO todos (title, done, priority) VALUES ($1, $2, $3)',
    [title, false, priority]
  );
}

export async function toggleTodo(id: number, done: boolean): Promise<void> {
  const db = await getDb();
  await db.execute('UPDATE todos SET done = $1 WHERE id = $2', [done, id]);
}

export async function deleteTodo(id: number): Promise<void> {
  const db = await getDb();
  await db.execute('DELETE FROM todos WHERE id = $1', [id]);
}