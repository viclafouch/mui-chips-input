> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-chips-input/llms.txt

# TextField inheritance

> The props of the MUI TextField that MuiChipsInput accepts, and those it refuses.

`MuiChipsInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](https://viclafouch.github.io/mui-chips-input/docs/css.md#slotprops).

### Example

```jsx
<MuiChipsInput size="small" variant="outlined" disabled />
```
