import Database from "@tauri-apps/plugin-sql";
import  type { Todo } from '../types/types';
import {appDataDir,join} from "@tauri-apps/api/path";
import {copyFile, remove} from "@tauri-apps/plugin-fs";

const DB_FILENAME = 'todo.db';

export const TODO_LIMIT = 20; // Limit the number of todos fetched from the database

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

// Function to export the database file to a specified path
export async function backupDatabase(sourcePath: string): Promise<void> {
  const db = await getDb();
  await db.execute('VACUUM INTO $1', [sourcePath]); // Ensure the database is compacted before copying
}

// get todo limit count 
export async function getTodoLimit(): Promise<number> {
  const db = await getDb();
  const result = await db.select<{ count: number } []>(
    'SELECT COUNT(*) as count FROM todos'
  );
  return result[0].count;
}
// Function to restore the database from a specified backup path

export async function restoreDatabase(sourcePath: string): Promise<void> {
  const dataDir = await appDataDir();
  const liveDbPath = await join(dataDir, DB_FILENAME);

  // close the existing connection to the database befor restoring
  if(dbInstance){
    await dbInstance.close();
    dbInstance = null;
  }

  // Remove the existing database file
  await remove(liveDbPath).catch(() => {
    // Ignore errors if the file doesn't exist
  });

  // Copy the backup database file to the live database location
  await copyFile(sourcePath, liveDbPath);

  // Reopen the database connection
  await getDb();
}
