# FMA Collective

Landing page for **FMA Collective**, the group that brings Filipino Martial Arts
(Kali, Arnis, Eskrima) panels to comic conventions.

The site is a static page served from the `docs/` folder with GitHub Pages.

## Editing the site

| What to change | Where |
| --- | --- |
| Page copy, sections, footer | `docs/index.html` |
| Panelist names, styles and links | `docs/js/panelists.js` |
| Event list (upcoming and past) | `docs/js/events.js` |
| Colors, fonts, layout | `docs/css/style.css` |
| Logo / favicon | `docs/img/sun.svg` |

Panelists with an empty `url` show as plain text until a link is added.
The "Book the Panel" button in `docs/index.html` points at a placeholder
email address; replace `trainpekiti@gmail.com` with the real contact.

## Local preview

Open `docs/index.html` in a browser, or run any static server from `docs/`:

```
cd docs
python -m http.server 8000
```

## Repo contents

- `docs/` static landing page (GitHub Pages source)
- `FMA Collective/` .NET console project scaffold
