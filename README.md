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
| Logo / favicon | `docs/img/sun.png`, `docs/img/sun-icon.png` |

Panelists with an empty `url` show as plain text until a link is added.
Panelists appear in the order listed within their `group` (`main` or
`guest`). The `events` field holds
convention tags such as "SDCC 2024" or "LACC 2025".

The "Book the Panel" button in `docs/index.html` sends mail to the panel
contact address; change the `mailto:` link there if the address changes.

## Cache busting

The stylesheet and script tags in `docs/index.html` carry a `?v=` version
string. Bump it whenever you change CSS or JS so visitors get the new files
right away instead of a cached copy.

## Local preview

Open `docs/index.html` in a browser, or run any static server from `docs/`:

```
cd docs
python -m http.server 8000
```

## Repo contents

- `docs/` static landing page (GitHub Pages source)
- `FMA Collective/` .NET console project scaffold
