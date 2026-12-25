import type React from 'react'
import { filledInputClasses } from '@mui/material/FilledInput'
import { inputBaseClasses } from '@mui/material/InputBase'
import { inputLabelClasses } from '@mui/material/InputLabel'
import { styled } from '@mui/material/styles'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

export const TextError: React.ComponentType<React.ComponentProps<'span'>> =
  styled('span')({
    display: 'block'
  })

type RootProps = TextFieldProps & {
  ownerState: object
}

export const Root: React.ComponentType<RootProps> = styled(TextField, {
  name: 'MuiChipsInput',
  slot: 'root'
})({
  maxWidth: '100%',

  [`& .${inputBaseClasses.root}`]: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    rowGap: 5,
    paddingBlock: 9,
    paddingInline: '10px 30px'
  },

  [`& .${inputBaseClasses.input}`]: {
    minWidth: 30,
    width: 'auto',
    flexGrow: 1,
    alignSelf: 'center',
    textOverflow: 'ellipsis',
    padding: '7.5px 4px'
  },

  [`& .${inputBaseClasses.sizeSmall}`]: {
    paddingBlock: 5,

    [`& .${inputBaseClasses.input}`]: {
      padding: '3.5px 4px'
    }
  },

  [`& .${inputLabelClasses.root} + .${filledInputClasses.root}`]: {
    paddingBlock: '20px 2px',

    [`&.${inputBaseClasses.sizeSmall}`]: {
      paddingBlock: '17px 2px'
    }
  }
})
