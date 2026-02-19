# Cursor Reflex Game

A tiny browser game built to test Cursor end-to-end coding flow.

## How to run

1. Clone this repository.
2. Open `index.html` in a browser.
   - Or serve it with a local web server, for example:
     - `python3 -m http.server 8000`
     - Open `http://localhost:8000`

## How to play

- Click **Start Game**.
- A green tile moves around the 3x3 board.
- Click the active tile as fast as possible before it moves.
- The round lasts **30 seconds**.
- Score is tracked live and best score is saved in browser local storage.
- You can also use keyboard keys **1-9** to hit tiles.

## Files

- `index.html` - app structure
- `styles.css` - app styling
- `app.js` - game logic