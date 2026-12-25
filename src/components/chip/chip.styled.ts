import type React from 'react'
import Chip, { type ChipProps } from '@mui/material/Chip'
import { styled } from '@mui/material/styles'

type ChipStyledProps = ChipProps & {
  ownerState: object
}

export const ChipStyled: React.ComponentType<ChipStyledProps> = styled(Chip, {
  name: 'MuiChipsInput',
  slot: 'chip'
})(({ theme }) => {
  const { palette } = theme.vars ?? theme

  return {
    maxWidth: '100%',
    margin: '2px 4px',
    height: 32,
    variants: [
      { props: { size: 'small' }, style: { height: 26 } },
      {
        props: { isEditing: true },
        style: {
          backgroundColor: palette.primary.light,
          color: palette.primary.contrastText
        }
      }
    ]
  }
})
