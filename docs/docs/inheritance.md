---
description: The props of the MUI TextField that MuiChipsInput accepts, and those it refuses.
sidebar_position: 4
---

# TextField inheritance

`MuiChipsInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](./css.md#slotprops).

### Example

```jsx
<MuiChipsInput size="small" variant="outlined" disabled />
```
