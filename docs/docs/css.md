---
sidebar_position: 5
---

# CSS

Like any component, if you want to override a component's styles using custom classes, you can use the `className` prop.

```jsx
<MuiChipsInput className="my-class-name" />
```

Then, you can use the different global class names (see below) to target an element of `MuiChipsInput`.


| 	Global class                            | Description                                                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `.MuiChipsInput-TextField`                        | 	Styles applied to the root element.                                                                                                                   |
| `.MuiChipsInput-Chip`                        | 	Styles applied to the [Chip](https://mui.com/material-ui/api/chip/) component.                                                                                                                   |
| `.MuiChipsInput-Chip-Editing`                        | 	Styles applied to the [Chip](https://mui.com/material-ui/api/chip/) component when user is editing it.                                                                                                                   |

For example: target the `.MuiChipsInput-Chip` global class name to customize all chips.

## Example with styled-components / emotion

```jsx
import { styled } from 'styled-components' // or emotion
import { MuiChipsInput } from 'mui-chips-input'

const MuiChipsInputStyled = styled(MuiChipsInput)`
  & input {
    color: red;
  }
`

function MyComponent() {
  return <MuiChipsInputStyled />
}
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
        root: { maxWidth: 400 },
        chip: { borderRadius: 4 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, ComponentsVariants, Theme } from '@mui/material/styles'
import type { MuiChipsInputProps } from 'mui-chips-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiChipsInput: 'root' | 'chip'
  }

  interface ComponentsPropsList {
    MuiChipsInput: Partial<MuiChipsInputProps>
  }

  interface Components {
    MuiChipsInput?: {
      defaultProps?: ComponentsPropsList['MuiChipsInput']
      styleOverrides?: ComponentsOverrides<Theme>['MuiChipsInput']
      variants?: ComponentsVariants['MuiChipsInput']
    }
  }
}
```
