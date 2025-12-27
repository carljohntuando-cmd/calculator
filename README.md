# Calculator

A lightweight web-based calculator. Open `index.html` in a browser to use a simple, responsive calculator UI implemented with HTML, CSS and JavaScript.

## Table of Contents
- [Project](#project)
- [Demo / Quick Start](#demo--quick-start)
- [Features](#features)
- [Files](#files)
- [Installation & Usage](#installation--usage)
- [Customization](#customization)
- [Development Notes](#development-notes)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## Project

This small project is a client-side calculator app built with plain HTML, CSS and JavaScript. It's intended as a simple utility or starter template for learning DOM manipulation and event handling.

## Demo / Quick Start

1. Open the project folder in your file manager or code editor.
2. Open `[index.html](index.html)` in a web browser (double-click or use your editor's Live Preview).

Supported browsers: modern Chrome, Edge, Firefox, Safari.

## Features

- Basic arithmetic: addition, subtraction, multiplication, division
- Clear / backspace support
- Keyboard and mouse input (if implemented in `script.js`)
- Responsive layout using `style.css`

## Files

- [index.html](index.html): Main HTML page containing the calculator UI
- [script.js](script.js): JavaScript logic handling user input and calculations
- [style.css](style.css): Styling and responsive layout

## Installation & Usage

No build tools or dependencies are required — this is a static site.

To run locally:

1. Ensure files are present in the same folder: `index.html`, `script.js`, `style.css`.
2. Open `index.html` in your browser. Example using Windows File Explorer: right-click → Open with → choose your browser.

Optional: Serve via a simple static server for features that require HTTP (e.g., fetch) — using Python:

```bash
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Customization

- To change styling: edit `style.css`.
- To extend calculation logic or add features: edit `script.js`. Keep logic separated into small functions for maintainability.

## Development Notes

- Keep UI accessible: ensure buttons have descriptive text and use proper focus outlines for keyboard users.
- Sanitize and validate input before performing operations to avoid runtime errors.



