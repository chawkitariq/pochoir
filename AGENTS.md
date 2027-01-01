# Pochoir

Standalone design system. Rules are in `README.md`, values and components in `pochoir.css`, drawings in `pochoir.js`.

- The style serves any subject: a new part must work on a page that has nothing to do with the examples.
- The whole project is in English: text, file names, classes, variables, comments and commits.
- A value exists in one place only: `pochoir.css`. A page never adds a colour.
- A new component goes into `pochoir.css` and `index.html`, in both themes. A new pair of colours gets its `@contrast` line.
- No name of a person, client or account in this repository, except in `LICENSE`. Example data is made up and says so.
- Done when `node scripts/check.mjs` exits with 0 and the page has been looked at.
