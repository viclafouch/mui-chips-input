<div align="center">
<h1>Material UI chips input</h1>
  <p>A chips input designed for the React library <a href="https://mui.com/">MUI (Material UI)</a></p>
</div>
<div align="center">

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/viclafouch/mui-chips-input/blob/main/LICENSE)
![ts](https://badgen.net/badge/Built%20With/TypeScript/blue)
[![npm](https://img.shields.io/npm/v/mui-chips-input)](https://www.npmjs.com/package/mui-chips-input)

<div align="center">
  <img src="https://github.com/viclafouch/mui-chips-input/blob/main/mui-chips-input.gif" width="100%" />
</div>

</div>

## Installation

```bash
npm install mui-chips-input
```

## Usage

```jsx
import React from 'react'
import { MuiChipsInput } from 'mui-chips-input'

const MyComponent = () => {
  const [chips, setChips] = React.useState([])

  const handleChange = (newChips) => {
    setChips(newChips)
  }

  return (
    <MuiChipsInput value={chips} onChange={handleChange} />
  )
}
```

## Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

## [Documentation](https://viclafouch.github.io/mui-chips-input/)

## Migrate from v9 to v10

### Renamed

The component now follows the conventions of MUI: see [Customization](https://viclafouch.github.io/mui-chips-input/docs/css/).

| Before | Now |
| --- | --- |
| `renderChip` | `slotProps.chip`, or `slots.chip` to replace it |
| `clearInputOnBlur` | `blurBehavior="clear"` |
| `addOnBlur` | `blurBehavior="add"` |
| `addOnWhichKey` | `addOnKey` |
| `disableEdition` | `disableEditing` |
| `hideClearAll` | `hideClearButton` |
| type `MuiChipsInputChip` | `string` |
| types `MuiChipsInputChipProps`, `MuiChipsInputChipComponent` | `ChipProps` of MUI |
| `.MuiChipsInput-TextField` | `.MuiChipsInput-root` |
| `.MuiChipsInput-Chip` | `.MuiChipsInput-chip` |
| `.MuiChipsInput-Chip-Editing` | `.MuiChipsInput-chipEditing` |

### Changed

- MUI 9 and React 19 are required. With MUI 7 or React 18, stay on v9.
- Enter on a focused chip now edits it. It used to delete it: Backspace and Delete still do.
- New props: `defaultValue` and `name`, which sends each chip with the form.
- Without a `value`, the component keeps its own. Start a controlled value at `[]`, never at `undefined`.
- The code is compiled by the [React Compiler](https://react.dev/reference/react-compiler/compiling-libraries). Give a new array when `value` changes: an array changed in place is not seen.
- The supported browsers are [those of MUI 9](https://mui.com/material-ui/getting-started/supported-platforms/): Chrome 117, Edge 121, Firefox 121 and Safari 17.
- `transpilePackages` is no longer needed in Next.js.
- `@mui/icons-material` is no longer needed. Remove it if your app does not use it.
- [`validate`](https://viclafouch.github.io/mui-chips-input/docs/api-reference/#validate) can return several results, to show several errors at once.
- `ref` always gives the root element. It used to give the `<input>` after the second render: use `inputRef` for it.
- `slotProps.input.startAdornment` now sits before the chips instead of replacing them.
- The error of a refused chip is announced to screen readers.
- The published file is now `dist/index.js`. An import of `mui-chips-input` stays the same. An import of `mui-chips-input/dist/mui-chips-input.es.js` must become `mui-chips-input`.
- `package.json` has no `main` field anymore, only `exports`. A tool that does not read `exports`, such as webpack 4, no longer finds the package.
- The package declares `sideEffects: false`, so a bundler drops what your app does not use.

## Changelog

Go to [GitHub Releases](https://github.com/viclafouch/mui-chips-input/releases)

## TypeScript

This library comes with TypeScript "typings". If you happen to find any bugs in those, create an issue.

### 🐛 Bugs

Please file an issue for bugs, missing documentation, or unexpected behavior.

### 💡 Feature Requests

Please file an issue to suggest new features. Vote on feature requests by adding
a 👍. This helps maintainers prioritize what to work on.

## LICENSE

MIT
