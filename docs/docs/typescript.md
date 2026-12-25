---
sidebar_position: 6
---

# TypeScript

This package is written in **TypeScript**. So you don't need to create your own types. Here an example if you use **TypeScript**.

**Nota bene**: Props are defined within the `MuiChipsInputProps` type.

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
