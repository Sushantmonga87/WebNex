# WebNex React + Vite

The site runs as a React application with Vite. Each page is a JSX component in
`src/legacy/`; page-specific titles, stylesheets, and legacy interaction scripts
are exported alongside the component. Pages use clean URLs such as `/page-about`;
old `.html` URLs redirect to their clean equivalents.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with
`npm run preview`.
