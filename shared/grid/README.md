# Shared Grid

Reusable `<Grid>` component for the practice apps in `Transition/`.
Renders an N×N CSS-grid of `.Cell`s over a background image, with a
`react-transition-group` fade wired up.

## Import

The `@shared` Vite alias points at `Transition/shared/`, so from any
configured project:

```jsx
import Grid from '@shared/grid/Grid';
import myImage from './images/whatever.png';

<Grid cellCount={10} image={myImage} />
```

### Props

| Prop        | Type     | Default | Notes                                  |
| ----------- | -------- | ------- | -------------------------------------- |
| `cellCount` | number   | `10`    | Grid is `cellCount × cellCount` cells. |
| `image`     | string   | —       | URL/imported asset used as background. |

## Per-project setup

The alias + filesystem access are already wired into each consuming
project's `vite.config.js`:

```js
resolve: { alias: { '@shared': fileURLToPath(new URL('../shared', import.meta.url)) } },
server:  { fs: { allow: ['..'] } },
```

Each consuming project must also have these dependencies installed
(the grid imports `react-transition-group` and the styles are SCSS):

| Project                | react-transition-group | sass |
| ---------------------- | ---------------------- | ---- |
| CSSTransition          | ✅                     | ✅   |
| VariableCSSTransition  | ✅                     | ➕ add `sass` |
| GroupTransition        | ➕ add `react-transition-group` | ➕ add `sass` |
| Boxes                  | ✅ (has its own copy — not wired to `@shared`) | ✅ |

To add missing deps in a project:

```sh
npm install react-transition-group sass
```

> **Boxes** keeps its original `src/Grid.jsx` / `src/Grid.scss` and was
> intentionally left untouched. It does not use the `@shared` alias.
