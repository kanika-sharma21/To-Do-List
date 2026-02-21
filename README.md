# My Todos

A small browser-based Todo app with date-grouping, themes, and local persistence.

# Live Link : https://my-todo-list-21.netlify.app/

## Features

- Add tasks with an assigned date (defaults to today).
- Tasks are grouped and displayed under date headers.
- Mark tasks done with a checkbox.
- Edit task text and date by double-clicking a task.
- Delete tasks.
- Three color themes: Light, Dark, Ocean (select from the toolbar).
- Data persists locally in the browser via `localStorage`.

## Files

- `todo.html` — main page and UI.
- `todo.js` — application logic: add, edit, delete, group-by-date, themes, and localStorage.
- `todo.css` — styles and themes.

## Local persistence

This app stores data in the browser only (no server):

- Tasks are saved under the key `todos_v1` in `localStorage`.
- Selected theme is saved under the key `todos_theme_v1`.

That means tasks survive page reloads and browser restarts for the same profile and origin, but they are not synced across devices.

## Run locally

A simple way to try the app is to serve the folder and open the page in your browser:

```powershell
# from c:\PROJECT\JS
py -m http.server 8000
# then open http://localhost:8000/todo.html
```

Or just open `todo.html` directly in the browser (some features like date input work without a server).

## Tips

- Double-click a task text to edit the task and its date.
- Use the theme selector in the top-right to switch themes — the choice is remembered.
- To inspect saved data, open DevTools → Application → Local Storage or run in console:

```javascript
JSON.parse(localStorage.getItem('todos_v1'))
localStorage.getItem('todos_theme_v1')
```

## Next ideas

- Remote sync (Firebase/Supabase or a simple backend) to persist across devices.
- Filters (Today/All/Completed) and bulk actions.
- Optional export/import (JSON) for backups.

If you want any of the next ideas implemented, tell me which one and I will add it.
