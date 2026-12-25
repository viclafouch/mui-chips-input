> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-chips-input/llms.txt

# React Hook Form

> Use MuiChipsInput in a form of React Hook Form, with validation.

`MuiChipsInput` in a form of [React Hook Form](https://react-hook-form.com/):

```tsx
import React from 'react'
import Button from '@mui/material/Button'
import { MuiChipsInput } from 'mui-chips-input'
import { Controller, useForm } from 'react-hook-form'

const App = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      chips: []
    }
  })

  const onSubmit = (data) => {
    alert(JSON.stringify(data))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="chips"
        control={control}
        rules={{ validate: (chips) => chips.length > 0 }}
        render={({ field: { ref, ...field }, fieldState }) => (
          <MuiChipsInput
            {...field}
            inputRef={ref}
            helperText={fieldState.invalid ? 'Add at least one chip' : ''}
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

[![Open in CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/stoic-christian-nzxtg5)
