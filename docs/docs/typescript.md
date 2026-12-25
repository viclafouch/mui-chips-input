---
description: Use MuiChipsInput with its types, in a complete example.
sidebar_position: 6
---

# TypeScript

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
