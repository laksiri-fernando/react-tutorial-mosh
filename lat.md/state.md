# State management

State is managed locally via React's `useState` hook. No global state library is used. State is lifted to the nearest common ancestor when child components need to coordinate.

## Local state patterns

Two state variables exist in the app:

- **selectedIndex** in [[react-app/src/components/ListGroup.tsx]] tracks the currently highlighted list item. It is internal to `ListGroup` and updates on item click.
- **alertVisible** in [[react-app/src/App.tsx]] controls whether the `Alert` component is rendered. It is toggled by the `Button` click handler and dismissed by the `Alert` close handler.

## Callback pattern

Child components communicate upwards via optional callback props typed as arrow functions:

- `ListGroup` accepts `onSelectItem?: (item: string) => void` — invoked with the clicked item string.
- `Alert` accepts `onClose: () => void` — invoked when the close button is clicked.
- `Button` accepts `onClick?: () => void` — invoked when the button is clicked.
