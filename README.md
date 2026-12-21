# Library App

A dynamic personal library web application built as part of **The Odin Project** JavaScript curriculum. Users can add books via a modal form, track their reading status, and remove books from their collection.

## Features

- **Add Books:** Interactive modal dialog (`<dialog>`) with form validation to add new books (title, author, page count, and read status).
- **Toggle Read Status:** Update whether a book has been read directly from each card using a shared prototype method.
- **Remove Books:** Delete individual books cleanly from the collection using unique `crypto.randomUUID()` identifiers linked via `data-id` attributes.
- **Responsive Grid Layout:** Automatically adapts the book cards layout using CSS Grid.

## Built With

- **HTML5:** Semantic structure and native `<dialog>` modal element.
- **CSS3:** Flexbox, CSS Grid (`auto-fill`, `minmax`), and custom card styling.
- **JavaScript (ES6+):** Object Constructors, Prototypal Inheritance (`Book.prototype`), DOM manipulation, and event handling.

## Key Concepts Practiced

- Separating application state (`myLibrary` array) from DOM rendering logic.
- Instantiating objects safely with constructors and `new.target` validation.
- Sharing methods across instances via `Book.prototype` to optimize memory usage.
- Linking DOM nodes to underlying data objects using `data-*` attributes and `crypto.randomUUID()`.
