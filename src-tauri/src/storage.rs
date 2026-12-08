use std::fs;
use std::io;
use std::path::{Path, PathBuf};
use std::time::UNIX_EPOCH;

use serde::Serialize;

const NOTE_EXT: &str = "md";

#[derive(Serialize)]
pub struct NoteMeta {
    pub name: String,
    pub modified: u64,
}

fn io_err(e: io::Error) -> String {
    e.to_string()
}

fn validate_name(name: &str) -> Result<&str, String> {
    let invalid = name.trim().is_empty() || name.starts_with('.') || name.contains(['/', '\\']);
    if invalid {
        return Err(format!("invalid name: {name:?}"));
    }
    Ok(name)
}

fn notebook_dir(root: &Path, notebook: &str) -> Result<PathBuf, String> {
    Ok(root.join(validate_name(notebook)?))
}

fn note_file(root: &Path, notebook: &str, note: &str) -> Result<PathBuf, String> {
    let name = validate_name(note)?;
    Ok(notebook_dir(root, notebook)?.join(format!("{name}.{NOTE_EXT}")))
}

pub fn list_notebooks(root: &Path) -> Result<Vec<String>, String> {
    let mut names = Vec::new();
    for entry in fs::read_dir(root).map_err(io_err)? {
        let entry = entry.map_err(io_err)?;
        let name = entry.file_name().to_string_lossy().into_owned();
        if entry.path().is_dir() && !name.starts_with('.') {
            names.push(name);
        }
    }
    names.sort_by_key(|n| n.to_lowercase());
    Ok(names)
}

pub fn create_notebook(root: &Path, notebook: &str) -> Result<(), String> {
    fs::create_dir(notebook_dir(root, notebook)?).map_err(io_err)
}

pub fn list_notes(root: &Path, notebook: &str) -> Result<Vec<NoteMeta>, String> {
    let mut notes = Vec::new();
    for entry in fs::read_dir(notebook_dir(root, notebook)?).map_err(io_err)? {
        let path = entry.map_err(io_err)?.path();
        if path.extension().and_then(|e| e.to_str()) != Some(NOTE_EXT) {
            continue;
        }
        let Some(name) = path.file_stem().and_then(|s| s.to_str()) else {
            continue;
        };
        let modified = fs::metadata(&path)
            .and_then(|m| m.modified())
            .map_err(io_err)?
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);
        notes.push(NoteMeta {
            name: name.to_string(),
            modified,
        });
    }
    notes.sort_by(|a, b| b.modified.cmp(&a.modified));
    Ok(notes)
}

pub fn create_note(root: &Path, notebook: &str, note: &str) -> Result<(), String> {
    fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(note_file(root, notebook, note)?)
        .map(|_| ())
        .map_err(io_err)
}

pub fn read_note(root: &Path, notebook: &str, note: &str) -> Result<String, String> {
    fs::read_to_string(note_file(root, notebook, note)?).map_err(io_err)
}

pub fn save_note(root: &Path, notebook: &str, note: &str, content: &str) -> Result<(), String> {
    let path = note_file(root, notebook, note)?;
    let tmp = path.with_extension("md.tmp");
    fs::write(&tmp, content).map_err(io_err)?;
    fs::rename(&tmp, &path).map_err(io_err)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_names_that_escape_the_root() {
        for name in ["", " ", ".", "..", ".hidden", "a/b", "a\\b", "../x"] {
            assert!(validate_name(name).is_err(), "{name:?}");
        }
        assert!(validate_name("Ideas").is_ok());
    }
}