import type React from 'react'
import Chip, { type ChipProps } from '@mui/material/Chip'
import { styled } from '@mui/material/styles'

export const ChipStyled: React.ComponentType<ChipProps> = styled(Chip, {
  name: 'MuiChipsInput',
  slot: 'Chip'
})(({ theme, size }) => {
  const { palette } = theme.vars ?? theme

  return {
    maxWidth: '100%',
    margin: '2px 4px',
    height: size === 'small' ? '26px' : '32px',

    '&[aria-disabled="true"] > svg': {
      color: palette.action.disabled,
      cursor: 'default'
    },

    '&.MuiChipsInput-Chip-Editing': {
      backgroundColor: palette.primary.light,
      color: palette.primary.contrastText
    }
  }
})
