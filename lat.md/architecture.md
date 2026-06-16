# Architecture

This project is a React tutorial app built with TypeScript and Vite, following Mosh Hamedani's course structure. It demonstrates component composition, state management with hooks, and Bootstrap integration.

## Stack

The app uses React 19 with TypeScript, bundled by Vite 8, styled with Bootstrap 5, and linted with ESLint 10.

### Build tooling

[[react-app/vite.config.ts]] configures the Vite dev server with the React plugin. `package.json` defines scripts for `dev`, `build`, `lint`, and `preview`. TypeScript is configured in `tsconfig.app.json` targeting ES2023 with `react-jsx` transform.

### Entry point

[[react-app/src/main.tsx]] mounts the root `<App />` component into the DOM using `createRoot` from `react-dom/client`, wrapped in `<StrictMode>`. Bootstrap CSS is imported globally here.

## Component tree

The application has a shallow component hierarchy rooted at [[react-app/src/App.tsx|App]], which composes `ListGroup`, `Alert`, and `Button`.

```
main.tsx
 └── App.tsx
      ├── ListGroup (cities list with selection)
      ├── Alert (dismissible message)
      └── Button (triggers alert visibility)
```
