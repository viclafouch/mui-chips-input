import generateUtilityClasses from '@mui/material/generateUtilityClasses'

export const chipsInputClasses = generateUtilityClasses('MuiChipsInput', [
  'root',
  'chip',
  'chipEditing',
  'clearButton'
])

export type MuiChipsInputClasses = typeof chipsInputClasses
