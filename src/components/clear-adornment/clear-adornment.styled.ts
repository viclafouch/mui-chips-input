import type React from 'react'
import IconButton, { type IconButtonProps } from '@mui/material/IconButton'
import { styled } from '@mui/material/styles'

export const EndAdornment: React.ComponentType<React.ComponentProps<'div'>> =
  styled('div')({
    position: 'absolute',
    insetBlockStart: '50%',
    insetInlineEnd: 10,
    transform: 'translateY(-50%)'
  })

type ClearButtonProps = IconButtonProps & {
  ownerState: object
}

export const ClearButton: React.ComponentType<ClearButtonProps> = styled(
  IconButton,
  { name: 'MuiChipsInput', slot: 'clearButton' }
)({})
