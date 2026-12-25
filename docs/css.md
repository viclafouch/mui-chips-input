> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-chips-input/llms.txt

# Customization

> Style MuiChipsInput and replace its parts with slots, slotProps, classes and the MUI theme.

`MuiChipsInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

## Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [TextField](https://mui.com/material-ui/api/text-field/) | | | `.MuiChipsInput-root` | yes |
| `chip` | Each [Chip](https://mui.com/material-ui/api/chip/) | yes | yes | `.MuiChipsInput-chip` | yes |
| `clearButton` | The [IconButton](https://mui.com/material-ui/api/icon-button/) that removes every chip | yes |  | `.MuiChipsInput-clearButton` | yes |
| `clearIcon` | The icon of that button |  | yes |  |  |

The slots of the [TextField](https://mui.com/material-ui/api/text-field/#slots) itself work too: `input`, `htmlInput`, `inputLabel` and `formHelperText`.

One more class marks a state:

- `.MuiChipsInput-chipEditing`: The chip that the user edits.

## `slotProps`

The props of a slot, as an object or as a function. The function receives the `ownerState`: the props of the component and its state. `chip` also receives its `chip`, its `index` and `isEditing`.

```jsx
import FaceIcon from '@mui/icons-material/Face'

<MuiChipsInput
  slotProps={{
    chip: ({ chip, index, isEditing }) => ({
      icon: <FaceIcon />,
      color: isEditing ? 'primary' : 'default'
    }),
    clearButton: { title: 'Tout supprimer', 'aria-label': 'Tout supprimer' }
  }}
/>
```

## `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`, except for an icon, which receives the props of an [SvgIcon](https://mui.com/material-ui/api/svg-icon/).

## Classes

Target a class name, or take it from the exported `chipsInputClasses`:

```jsx
import { styled } from '@mui/material/styles'
import { MuiChipsInput, chipsInputClasses } from 'mui-chips-input'

const StyledMuiChipsInput = styled(MuiChipsInput)({
  [`& .${chipsInputClasses.chip}`]: {
    opacity: 0.8
  }
})
```

To add your own classes to the slots, with Tailwind CSS for example, use the `classes` prop:

```jsx
<MuiChipsInput classes={{ root: 'my-root', chip: 'my-class' }} />
```

## Theme

The theme customizes every `MuiChipsInput` of your app, as it does [any MUI component](https://mui.com/material-ui/customization/theme-components/).

```jsx
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  components: {
    MuiChipsInput: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: {
          maxWidth: 400,
          variants: [{ props: { hideClearButton: true }, style: { maxWidth: 300 } }]
        },
        chip: { borderRadius: 4 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, Theme } from '@mui/material/styles'
import type { MuiChipsInputProps } from 'mui-chips-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiChipsInput: 'root' | 'chip' | 'clearButton'
  }

  interface ComponentsPropsList {
    MuiChipsInput: Partial<MuiChipsInputProps>
  }

  interface Components {
    MuiChipsInput?: {
      defaultProps?: ComponentsPropsList['MuiChipsInput']
      styleOverrides?: ComponentsOverrides<Omit<Theme, 'components'>>['MuiChipsInput']
    }
  }
}
```
