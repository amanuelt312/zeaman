# Zaman homepage

One-page website for Zaman, in English and Amharic. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: the page. Amharic text is in the `data-am` attributes.
- `style.css`: colours are at the top, in `:root`.
- `app.js`: the card animation, the language button and the Telegram message.

To see it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

To put it online, host this folder as it is. No settings are needed.

When you change `style.css` or `app.js`, raise the `?v=` number in `index.html`, so visitors get the new file and not an old saved copy.
