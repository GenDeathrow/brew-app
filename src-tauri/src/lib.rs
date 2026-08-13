use tauri_plugin_sql::{
    Migration,
    MigrationKind,
};

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn initialize_vault(path: String) -> Result<(), String> {

    println!(
        "Initializing vault: {}",
        path
    );

    // For now this command simply verifies
    // that Tauri received the path.
    //
    // The actual SQLite initialization is
    // handled by tauri-plugin-sql.

    Ok(())
}

// #[tauri::command]
// fn open_vault(path: String) -> Result<(), String> {
//     // Open SQLite at `path`
//     // Run migrations
//     // Keep connection available
//     Ok(())
// }

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {


    let migrations = vec![
        Migration {
            version: 1,
            description: "initial_schema",
            sql: include_str!(
                "../migrations/0001_initial.sql"
            ),
            kind: MigrationKind::Up,
        },
    ];



    tauri::Builder::default()
        .plugin(
                    tauri_plugin_sql::Builder::default()
                        .add_migrations(
                            "sqlite:./BrewVault.db",
                            migrations,
                        )
                        .build()
                )
        .plugin(tauri_plugin_opener::init())
         .invoke_handler(
            tauri::generate_handler![
                initialize_vault
            ]
        )
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
