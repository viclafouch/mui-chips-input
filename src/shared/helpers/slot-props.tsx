import React from 'react'
import type { TextFieldProps } from '@mui/material/TextField'

type SlotProps = NonNullable<TextFieldProps['slotProps']>

type InputSlotProps = SlotProps['input']

export function prependStartAdornment(
  inputSlotProps: InputSlotProps,
  adornment: React.ReactNode
): InputSlotProps {
  if (typeof inputSlotProps === 'function') {
    return (ownerState) => {
      const resolvedProps = inputSlotProps(ownerState)

      return {
        ...resolvedProps,
        startAdornment: joinAdornments(resolvedProps?.startAdornment, adornment)
      }
    }
  }

  return {
    ...inputSlotProps,
    startAdornment: joinAdornments(inputSlotProps?.startAdornment, adornment)
  }
}

function joinAdornments(
  consumerAdornment: React.ReactNode,
  adornment: React.ReactNode
): React.ReactNode {
  return consumerAdornment ? (
    <>
      {consumerAdornment}
      {adornment}
    </>
  ) : (
    adornment
  )
}
