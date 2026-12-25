> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-chips-input/llms.txt

# TypeScript

> Use MuiChipsInput with its types, in a complete example.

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
