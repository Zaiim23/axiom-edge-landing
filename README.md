# Axiom Edge

**[View Live Demo](https://zaiim23.github.io/axiom-edge-landing/)**

A dependency-free marketing site for a fictional edge computing runtime. Eight static pages
share one design system: a black canvas, 1px borders, Inter for prose and JetBrains Mono for
labels, metrics and code.

## Pages

- `index.html`: product overview, capabilities, live status table and the deploy dialog.
- `docs.html`: install steps, runtime limits, webhook request and response samples, CLI reference.
- `pricing.html`: Hobby, Pro and Enterprise tiers.
- `changelog.html`: release timeline with technical notes.
- `login.html`: minimal sign-in form with simulated success.
- `about.html`: company, customers, careers and contact.
- `legal.html`: privacy, terms, DPA, subprocessors and acceptable use.
- `status.html`: regional availability and incident history.

## Run it

Open `index.html` directly in a browser. Every asset path is relative, so `file://` works.

Or serve the folder:

```sh
python -m http.server 8080
```

There is no build step, package manager, framework or external runtime dependency.

## Structure

- `public/styles.css`: design tokens, layout, components and responsive breakpoints.
- `public/app.js`: code tabs, mobile menu, deploy dialog and login simulation.
- `public/favicon.svg`: the black square mark with the accent bracket.

## Notes

All product names, metrics and customers are fictional. The deploy dialog and the sign-in form
are front-end demonstrations; no request is sent and no session is created.
