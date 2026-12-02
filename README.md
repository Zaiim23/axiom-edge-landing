# Axiom Edge 

Marketing site for Axiom Edge, a fictional edge-computing platform. Static
HTML, CSS and vanilla JavaScript with no build step, no package manager and no
dependencies.

## Run it

Open `index.html` straight from the filesystem, or serve the folder:

```sh
python -m http.server 8080
```

## Structure

- `index.html` - the whole page: header, hero, platform cards and footer
- `public/styles.css` - design tokens, layout and responsive rules
- `public/app.js` - code tab switcher and mobile navigation
- `public/favicon.svg` - the favicon

Inter and JetBrains Mono are loaded from Google Fonts. If that request fails the
page falls back to the system UI and monospace stacks, so rendering and behaviour
never depend on the network.
