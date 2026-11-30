# SHIVAM POST PRODUCTION — Portfolio

A responsive portfolio website for a video editor, built with plain HTML, CSS and JavaScript. No build step is required.

## Files

- `index.html` — page structure and embedded showreel
- `style.css` — layout, responsive styling and interactions
- `script.js` — reveal effects, pointer interactions and project links

## Preview locally

Open `index.html` in a modern browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.

## Add or update a project video

Open `script.js` and update the matching entry in the `PROJECTS` object. Keep the project key unchanged so the correct card continues to open its video.

The hero showreel is embedded in `index.html`. Replace its YouTube embed URL only when you intend to change the hero video.

## Notes

- The project uses Google Fonts with system fallbacks.
- Pointer effects are limited to supported desktop pointers; reduced-motion preferences are respected.
- The selected-work cards are editable project slots. Add final video links as they become available.
