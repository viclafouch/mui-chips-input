> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-chips-input/llms.txt

# MUI chips input

> A chips input designed for the React library MUI

This file contains all documentation content in a single document following the llmstxt.org standard.

## Getting Started

### Install

```bash
npm install mui-chips-input
```

It needs [MUI](https://mui.com/material-ui/getting-started/installation/) 9, with the styling engine that MUI installs, and React 19. It supports [the browsers of MUI](https://mui.com/material-ui/getting-started/supported-platforms/).

### Simple usage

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

### Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

With `defaultValue` and `name`, a component keeps its own value and sends it with its form. A Server Component can use it without any state:

```jsx
<form action={save}>
  <MuiChipsInput name="tags" />
</form>
```

---

## API Reference

The props are defined within `MuiChipsInputProps`.

### `value`

- Type: `string[]`
- Default: `undefined`: the component keeps its own value

Start a controlled value at `[]`, not at `undefined`. Give a new array at each change: an array changed in place is not seen.

```tsx
<MuiChipsInput value={['foo', 'bar']} />
```

### `defaultValue`

- Type: `string[]`
- Default: `[]`

The first value of a component that keeps its own value, without [`value`](#value).

```tsx
<MuiChipsInput name="tags" defaultValue={['foo']} />
```

### `onChange`

- Type: `(value: string[]) => void`
- Default: `undefined`

Gets called once the user adds, edits or removes a chip.

```tsx
const handleChange = (value) => {
  /**
  value: ['foo']
  **/
}

<MuiChipsInput onChange={handleChange} />
```

### `onAddChip`

- Type: `(chipValue: string, chipIndex: number) => void`
- Default: `undefined`

Gets called once the user adds a chip.

```tsx
const handleAddChip = (chipValue, chipIndex) => {
  /**
  chipValue: 'bar'
  chipIndex: 1
  **/
}

<MuiChipsInput value={['foo']} onAddChip={handleAddChip} />
```

### `onDeleteChip`

- Type: `(chipValue: string, chipIndex: number) => void`
- Default: `undefined`

Gets called once the user removes a chip.

```tsx
const handleDeleteChip = (chipValue, chipIndex) => {
  /**
  chipValue: 'foo'
  chipIndex: 0
  **/
}

<MuiChipsInput value={['foo']} onDeleteChip={handleDeleteChip} />
```

### `onEditChip`

- Type: `(chipValue: string, chipIndex: number) => void`
- Default: `undefined`

Gets called once the user has edited a chip. The user edits a chip with a double click on it, or with Enter when it has the focus.

```tsx
const handleEditChip = (chipValue, chipIndex) => {
  /**
  chipValue: 'bar'
  chipIndex: 0
  **/
}

<MuiChipsInput value={['foo']} onEditChip={handleEditChip} />
```

### `onInputChange`

- Type: `(inputValue: string) => void`
- Default: `undefined`

Gets called once the user updates the input value.

```tsx
const handleInputChange = (inputValue) => {
  /**
  inputValue: 'hello world'
  **/
}

<MuiChipsInput onInputChange={handleInputChange} />
```

### `inputValue`

- Type: `string` | `undefined`
- Default: `undefined`

Controls the text of the input, with [`onInputChange`](#oninputchange).

### `addOnKey`

- Type: `string` | `string[]`
- Default: `'Enter'`

The [key](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values), or the keys, that add a chip.

```tsx
<MuiChipsInput addOnKey={['Enter', ',']} />
```

### `blurBehavior`

- Type: `'keep'` | `'clear'` | `'add'`
- Default: `'keep'`

What becomes of the typed text when the user leaves the input: it stays, it is erased, or it becomes a chip.

```tsx
<MuiChipsInput blurBehavior="add" />
```

### `hideClearButton`

- Type: `boolean`
- Default: `false`

Hide the "x" icon button to prevent the user from deleting all the chips.

```tsx
<MuiChipsInput hideClearButton />
```

### `disableEditing`

- Type: `boolean`
- Default: `false`

Prevent the user from editing a chip.

```tsx
<MuiChipsInput disableEditing />
```

### `disableDeleteOnBackspace`

- Type: `boolean`
- Default: `false`

Backspace in an empty input deletes the last chip. This prop turns that off.

```tsx
<MuiChipsInput disableDeleteOnBackspace />
```

### `validate`

- Type: `(chipValue: string) => boolean | MuiChipsInputValidation | MuiChipsInputValidation[]`
- Default: `undefined`

Validates a chip that the user adds or edits. A refused chip stays in the input.

```tsx
<MuiChipsInput validate={(chipValue) => chipValue.length >= 3} />
```

To display a text, return a `MuiChipsInputValidation`:

```tsx
<MuiChipsInput
  validate={(chipValue) => ({
    isError: chipValue.length < 3,
    textError: 'The value must be at least 3 characters long'
  })}
/>
```

Return an array to run several validations. The text of each one that fails is displayed.

```tsx
<MuiChipsInput
  validate={(chipValue) => [
    {
      isError: chipValue.length > 40,
      textError: 'The value is too long'
    },
    {
      isError: chipValue.includes('@'),
      textError: 'The value cannot contain "@"'
    }
  ]}
/>
```

### `slots`, `slotProps`, `classes`

See [Customization](https://viclafouch.github.io/mui-chips-input/docs/css.md).

---

## Customization

`MuiChipsInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

### Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [TextField](https://mui.com/material-ui/api/text-field/) | | | `.MuiChipsInput-root` | yes |
| `chip` | Each [Chip](https://mui.com/material-ui/api/chip/) | yes | yes | `.MuiChipsInput-chip` | yes |
| `clearButton` | The [IconButton](https://mui.com/material-ui/api/icon-button/) that removes every chip | yes |  | `.MuiChipsInput-clearButton` | yes |
| `clearIcon` | The icon of that button |  | yes |  |  |

The slots of the [TextField](https://mui.com/material-ui/api/text-field/#slots) itself work too: `input`, `htmlInput`, `inputLabel` and `formHelperText`.

One more class marks a state:

- `.MuiChipsInput-chipEditing`: The chip that the user edits.

### `slotProps`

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

### `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`, except for an icon, which receives the props of an [SvgIcon](https://mui.com/material-ui/api/svg-icon/).

### Classes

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

### Theme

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

---

## TextField inheritance

`MuiChipsInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](https://viclafouch.github.io/mui-chips-input/docs/css.md#slotprops).

#### Example

```jsx
<MuiChipsInput size="small" variant="outlined" disabled />
```

---

## Playground

Need to play around with **MuiChipsInput** in a live environment before deciding if it's the right fit? No problem.

[![Edit on CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/mui-chips-input-fsf9p3?theme=dark)

---

## React Hook Form

`MuiChipsInput` in a form of [React Hook Form](https://react-hook-form.com/):

```tsx
import React from "react";
import Button from "@mui/material/Button";
import { MuiChipsInput } from "mui-chips-input";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  chips: z.array(z.string()).min(1),
});

const App = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      chips: []
    },
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    alert(JSON.stringify(data));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="chips"
        control={control}
        render={({ field: { ref, ...field }, fieldState }) => (
          <MuiChipsInput
            {...field}
            inputRef={ref}
            hideClearButton
            helperText={fieldState.error?.message}
            error={fieldState.invalid}
          />
        )}
      />
     <div>
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Submit
        </Button>
      </div>
    </form>
  )
}
```

[![Edit on CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/stoic-christian-nzxtg5)

---

## TypeScript

The package ships its types. The props are defined within the `MuiChipsInputProps` type.

```tsx
import React from 'react'
import { MuiChipsInput } from 'mui-chips-input'

const MyComponent = () => {
  const [value, setValue] = React.useState<string[]>([])

  const handleChange = (newValue: string[]) => {
    setValue(newValue)
  }

  return (
    <MuiChipsInput
      value={value}
      onChange={handleChange}
      size="medium"
      hideClearButton
    />
  )
}
```
