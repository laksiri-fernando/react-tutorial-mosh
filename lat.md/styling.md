# Styling

Styling uses Bootstrap 5 CSS classes applied directly via `className` on JSX elements. No CSS modules or custom stylesheets are used for component styling.

## Bootstrap integration

Bootstrap is imported once in [[react-app/src/main.tsx]] via `import 'bootstrap/dist/css/bootstrap.css'`. Components reference Bootstrap utility and component classes such as `list-group`, `list-group-item`, `alert`, `btn`, and their modifiers.

## Component class usage

Each component applies Bootstrap class names directly to JSX elements for layout and appearance.

- `ListGroup` uses `list-group` on the `<ul>` and `list-group-item active` on the selected `<li>`.
- `Alert` uses `alert alert-primary alert-dismissible fade show` for the container and `btn-close` for the dismiss button.
- `Button` uses `btn btn-{color}` where `{color}` is one of the standard Bootstrap color variants.
