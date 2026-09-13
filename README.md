# Digital Creative Group

A multilingual portfolio website for a digital studio offering web development,
application design, workflow automation, branding, and creative media.

[View the live site](https://mr-physicist2002.github.io/DigitalCreativeGroup/)

## Highlights

- English, Persian, Chinese, and Arabic content
- Left-to-right and right-to-left layouts
- Responsive service, portfolio, team, and contact sections
- Filterable project gallery and lightweight motion effects
- Static deployment with no build step

## Run locally

Open `index.html` directly, or serve the directory with any static web server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Structure

```text
index.html           page structure and metadata
css/styles.css       responsive layout, themes, and animation
js/translations.js   copy for all four languages
js/main.js           language switching and interactive behaviour
assets/              favicon and static assets
```

The contact form is a front-end demonstration and should be connected to a
trusted form handler or backend before production use.

