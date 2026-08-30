<script lang="ts">
  import { save, open } from '@tauri-apps/plugin-dialog';
  import { backupDatabase, restoreDatabase } from '../db/todoDB';
  import { todos } from '../store/todos';

  let status = '';

  async function handleBackup() {
    const path = await save({
      title: 'Save backup',
      defaultPath: 'todo-backup.db',
      filters: [{ name: 'SQLite DB', extensions: ['db'] }]
    });
    if (!path) return;

    await backupDatabase(path);
    status = 'BACKUP SAVED';
    setTimeout(() => (status = ''), 2500);
  }

  async function handleRestore() {
    const path = await open({
      title: 'Select backup to restore',
      multiple: false,
      filters: [{ name: 'SQLite DB', extensions: ['db'] }]
    });
    if (!path || Array.isArray(path)) return;

    const confirmed = confirm('This replaces all current data. Continue?');
    if (!confirmed) return;

    await restoreDatabase(path);
    await todos.refresh();
    status = 'RESTORED';
    setTimeout(() => (status = ''), 2500);
  }
</script>

<div class="backup-controls">
  <button class="mono" on:click={handleBackup}>Export backup</button>
  <button class="mono" on:click={handleRestore}>Restore from file</button>
  {#if status}<span class="status mono">{status}</span>{/if}
</div>

<style>
  .backup-controls {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--ink-line);
  }
  button {
    background: transparent;
    border: 1px solid var(--ink-line);
    color: var(--paper);
    padding: 0.4rem 0.8rem;
    font-size: 0.7rem;
    letter-spacing: 0.06em;
    border-radius: 2px;
    cursor: pointer;
  }
  button:hover { border-color: var(--brass); color: var(--brass); }
  button:focus-visible { outline: 2px solid var(--brass); outline-offset: 2px; }
  .status {
    font-size: 0.7rem;
    color: var(--sage);
    letter-spacing: 0.06em;
  }
</style>