---
sidebar_position: 1
---

# Getting Started

## Install

```bash
npm install mui-chips-input
```

### Peer dependencies

You need to have these peer dependencies installed:

- `@mui/material` >= 9.0.0
- `@emotion/react` >= 11.5.0
- `@emotion/styled` >= 11.3.0
- `react` >= 19.0.0
- `react-dom` >= 19.0.0

## Simple usage

Here is a simple usage for using the component:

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

## Next.js integration

The components carry `'use client'`: import them from a Server Component or a Client Component, with nothing to configure.

## Congratulations !

That's all, now let's deep dive into the [props](/docs/api-reference).