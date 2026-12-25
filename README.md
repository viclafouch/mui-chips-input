<div align="center">
  <img src="https://viclafouch.github.io/mui-chips-input/img/logo.png" height="80" alt="" />
  <h1>MUI chips input</h1>
  <p>A chips input for <a href="https://mui.com/">MUI</a></p>
  <img src="https://github.com/viclafouch/mui-chips-input/blob/main/mui-chips-input.gif" width="100%" alt="The chips input in use" />
</div>

```bash
npm install mui-chips-input
```

It needs MUI 9 and React 19.

```jsx
import React from 'react'
import { MuiChipsInput } from 'mui-chips-input'

const MyComponent = () => {
  const [chips, setChips] = React.useState([])

  return <MuiChipsInput value={chips} onChange={(newChips) => setChips(newChips)} />
}
```

[Documentation](https://viclafouch.github.io/mui-chips-input/) · [llms.txt](https://viclafouch.github.io/mui-chips-input/llms.txt) · [Releases](https://github.com/viclafouch/mui-chips-input/releases) · [MIT License](https://github.com/viclafouch/mui-chips-input/blob/main/LICENSE)
