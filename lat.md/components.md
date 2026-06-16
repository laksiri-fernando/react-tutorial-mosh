# Components

All components are functional components written in TypeScript. Props are typed via `interface` definitions and components use default exports.

## ListGroup

[[react-app/src/components/ListGroup.tsx]] renders a Bootstrap list group from a string array. It accepts `items`, `heading`, and an optional `onSelectItem` callback.

The component maintains internal state (`selectedIndex`) via `useState` to track the active item. Clicking an item updates the highlight and optionally calls the parent callback. An empty state message is shown when `items` is empty.

## Alert

[[react-app/src/components/Alert.tsx]] renders a dismissible Bootstrap alert with a close button. It accepts `children` via `ReactNode` for flexible content and an `onClose` callback for dismissal.

The alert visibility is controlled externally by the parent via conditional rendering — the component itself is stateless.

## Button

[[react-app/src/components/Button.tsx]] renders a Bootstrap-styled button with configurable color. It accepts an optional `children` string, a `color` prop restricted to Bootstrap color variants (defaults to `"primary"`), and an `onClick` handler.

## Message

[[react-app/src/Message.tsx]] is a simple component that displays a personalized greeting. It demonstrates basic JSX interpolation with a conditionally rendered fallback.

### Greeting fallback logic

When the `name` variable is truthy, the component renders "Hello, {name}!". Otherwise it renders the generic "Hello, World!".

## App

[[react-app/src/App.tsx]] is the root component that composes all child components. It manages the `alertVisible` boolean state and the `handleSelectItem` callback passed to ListGroup.
