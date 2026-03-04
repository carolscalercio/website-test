# Microsoft 2000s Desktop Website

A personal website that mimics a Windows 2000/XP desktop, with a floating Paint mockup and four content sections: About Me, Writing, Tinkering, and Readings.

## How to Run

1. **Open directly in browser**: Double-click `index.html` or drag it into your browser.
2. **Or use a local server** (recommended for best behavior):
   ```bash
   npx serve .
   ```
   Then open http://localhost:3000

## Features

- **Desktop**: Classic Windows 2000s-style desktop with blue gradient wallpaper
- **Desktop icons**: Double-click to open About Me, Writing, Tinkering, or Readings
- **Paint window**: Floating Paint mockup in the bottom-left with:
  - Pencil, brush, eraser, fill, and eyedropper tools
  - Color palette
  - Interactive drawing canvas
- **Taskbar**: Start button, open window indicators, live clock
- **Windows**: Draggable, minimizable, maximizable, closable

## Customization

- Edit content in `index.html` (About Me, Writing, Tinkering, Readings sections)
- Styles in `styles/desktop.css`, `styles/windows.css`, `styles/paint.css`
- Add custom icons to `assets/icons/`
