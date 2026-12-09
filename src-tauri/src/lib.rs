mod storage;

use std::path::PathBuf;

use storage::NoteMeta;
use tauri::{AppHandle, Manager};

fn root(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app
        .path()
        .document_dir()
        .map_err(|e| e.to_string())?
        .join("Nib");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir)
}

#[tauri::command]
fn list_notebooks(app: AppHandle) -> Result<Vec<String>, String> {
    storage::list_notebooks(&root(&app)?)
}

#[tauri::command]
fn create_notebook(app: AppHandle, notebook: String) -> Result<(), String> {
    storage::create_notebook(&root(&app)?, &notebook)
}

#[tauri::command]
fn list_notes(app: AppHandle, notebook: String) -> Result<Vec<NoteMeta>, String> {
    storage::list_notes(&root(&app)?, &notebook)
}

#[tauri::command]
fn create_note(app: AppHandle, notebook: String, note: String) -> Result<(), String> {
    storage::create_note(&root(&app)?, &notebook, &note)
}

#[tauri::command]
fn read_note(app: AppHandle, notebook: String, note: String) -> Result<String, String> {
    storage::read_note(&root(&app)?, &notebook, &note)
}

#[tauri::command]
fn save_note(
    app: AppHandle,
    notebook: String,
    note: String,
    content: String,
) -> Result<(), String> {
    storage::save_note(&root(&app)?, &notebook, &note, &content)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            list_notebooks,
            create_notebook,
            list_notes,
            create_note,
            read_note,
            save_note
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application")
}