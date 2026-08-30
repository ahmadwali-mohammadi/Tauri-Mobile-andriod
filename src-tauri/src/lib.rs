// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use tauri_plugin_sql :: {Migration,MigrationKind};

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
      let migrations = vec![
        Migration {
            version: 1,
            description: "create_todos",
            sql: include_str!("../migrations/v1_create_todos.sql"),
            kind: MigrationKind::Up,
        },
        Migration {
            version: 2,
            description: "add_priority_column",
            sql: include_str!("../migrations/v2_add_priority_column.sql"),
            kind: MigrationKind::Up,
        },
        Migration {
            version: 3,
            description: "create_categories",
            sql: include_str!("../migrations/v3_create_categories.sql"),
            kind: MigrationKind::Up,
        },
    ];

   tauri::Builder::default()
        .plugin(tauri_plugin_dialog:: init())
        .plugin(tauri_plugin_fs::init())
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations("sqlite:todo.db", migrations)
                .build(),
        )
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
    
}
