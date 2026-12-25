---
sidebar_position: 3
---

# API Reference

This article discusses the API and props of **MuiChipsInput**. Props are defined within `MuiChipsInputProps`.

## `value`

- Type: `string[]` | `undefined`
- Default: `[]`

```tsx
<MuiChipsInput value={['foo', 'bar']} />
```

## `defaultValue`

- Type: `string[]`
- Default: `[]`

The first value of a component that keeps its own value, without [`value`](#value).

```tsx
<MuiChipsInput name="tags" defaultValue={['foo']} />
```

## `onChange`

- Type: `(value: string[]) => void`
- Default: `undefined`

Gets called once the user adds or removes a chip.

```tsx
const handleChange = (value) => {
  /**
  value: ['foo']
  **/
}

<MuiChipsInput onChange={handleChange} />
```

## `onAddChip`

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

## `onDeleteChip`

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

## `onEditChip`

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

## `onInputChange`

- Type: `(inputValue) => void`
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

## `inputValue`

- Type: `string` | `undefined`
- Default: `undefined`

Controls the text of the input, with [`onInputChange`](#oninputchange).

## `addOnKey`

- Type: `string` | `string[]`
- Default: `'Enter'`

The [key](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values), or the keys, that add a chip.

```tsx
<MuiChipsInput addOnKey={['Enter', ',']} />
```

## `blurBehavior`

- Type: `'keep'` | `'clear'` | `'add'`
- Default: `'keep'`

What becomes of the typed text when the user leaves the input: it stays, it is erased, or it becomes a chip.

```tsx
<MuiChipsInput blurBehavior="add" />
```

## `hideClearButton`

- Type: `boolean`
- Default: `false`

Hide the "x" icon button to prevent the user from deleting all the chips.

```tsx
<MuiChipsInput hideClearButton />
```

## `disableEditing`

- Type: `boolean`
- Default: `false`

Prevent the user from editing a chip .

```tsx
<MuiChipsInput disableEditing />
```

## `disableDeleteOnBackspace`

- Type: `boolean`
- Default: `false`

By default, if the input field is empty and the user presses the delete key, the last chip will be deleted. You can disable this logic.

```tsx
<MuiChipsInput disableDeleteOnBackspace />
```

## `validate`

- Type: `(chipValue: string) => boolean | MuiChipsInputValidation | MuiChipsInputValidation[]`
- Default: `() => true`

Set a validation to your new chips, or when user is editing a chip.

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

## `slots`, `slotProps`, `classes`

See [Customization](/docs/css/).
