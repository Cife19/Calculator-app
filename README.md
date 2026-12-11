# Calculator App

A clean, responsive calculator built with HTML, CSS, Bootstrap 5 and JavaScript.

**Live demo:** https://cife19.github.io/calculator-app/

## Features

- Addition, subtraction, multiplication and division
- Chained calculations (for example `5 + 3 × 2`, worked out step by step)
- Decimal numbers, percentage (%) and positive/negative (+/−) buttons
- Delete (⌫) to remove the last digit, and AC to clear everything
- Shows the full expression in a small line above the result
- Handles divide-by-zero with a clear error message
- Fixes floating-point errors (`0.1 + 0.2` shows `0.3`)
- Keyboard support on laptops and desktops
- Fully responsive: works on phones, tablets and desktops, in portrait and landscape

## Technologies

- HTML5
- CSS3 (Grid, media queries)
- Bootstrap 5 (container, card and responsive columns)
- JavaScript (DOM manipulation, event delegation, state management)

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0-9` and `.` | Type numbers |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete last digit |
| `Esc` or `Delete` | Clear all |
| `%` | Percentage |

## How to run

1. Download or clone this repository.
2. Open `index.html` in any browser.

No installation is needed. An internet connection is required to load Bootstrap.

## What I learned

- Keeping track of an app's state (current value, previous value, operator) with JavaScript variables
- Using one event listener for many buttons (event delegation)
- Building a responsive button grid with CSS Grid
- Dealing with floating-point precision in JavaScript

## Author

Caleb Bayode
