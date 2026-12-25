import type React from 'react'
import { inputBaseClasses } from '@mui/material/InputBase'
import { styled } from '@mui/material/styles'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

export const EndAdornment: React.ComponentType<React.ComponentProps<'div'>> =
  styled('div')({
    position: 'absolute',
    insetBlockStart: '50%',
    insetInlineEnd: 10,
    transform: 'translateY(-50%)'
  })

export const TextError: React.ComponentType<React.ComponentProps<'span'>> =
  styled('span')({
    display: 'block'
  })

type RootProps = TextFieldProps & {
  ownerState: object
}

const STYLING_PROPS: PropertyKey[] = ['as', 'ownerState', 'sx', 'theme']

export const Root: React.ComponentType<RootProps> = styled(TextField, {
  name: 'MuiChipsInput',
  slot: 'Root',
  shouldForwardProp: (prop) => {
    return !STYLING_PROPS.includes(prop)
  }
})(({ size, variant, label, hiddenLabel }) => {
  const isSmall = size === 'small'
  const isLabelInside = variant === 'filled' && label && !hiddenLabel
  const paddingAroundLabel = isSmall ? '17px 2px' : '20px 2px'
  const paddingAlone = isSmall ? '5px' : '9px'

  return {
    maxWidth: '100%',

    [`& .${inputBaseClasses.root}`]: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      rowGap: 5,
      paddingBlock: isLabelInside ? paddingAroundLabel : paddingAlone,
      paddingInline: '10px 30px'
    },

    [`& .${inputBaseClasses.input}`]: {
      minWidth: 30,
      width: 'auto',
      flexGrow: 1,
      alignSelf: 'center',
      textOverflow: 'ellipsis',
      padding: isSmall ? '3.5px 4px' : '7.5px 4px'
    }
  }
})
