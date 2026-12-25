import React from 'react'
import { chipsInputClasses } from '@shared/constants/classes'
import { CloseIcon } from '@shared/constants/icons'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiChipsInputOwnerState } from '@shared/types/mui-chips-input'
import { ClearButton, EndAdornment } from './clear-adornment.styled'

type ClearAdornmentProps = {
  ownerState: MuiChipsInputOwnerState
  onClear: () => void
}

export const ClearAdornment = ({
  ownerState,
  onClear
}: ClearAdornmentProps) => {
  const { value, disabled, classes, slots, slotProps } = ownerState
  const ClearIcon = slots?.clearIcon ?? CloseIcon
  const clearButtonProps = resolveSlotProps(slotProps?.clearButton, ownerState)

  return (
    <EndAdornment
      style={{ visibility: value.length > 0 ? 'visible' : 'hidden' }}
    >
      <ClearButton
        aria-label="Clear"
        title="Clear"
        size="small"
        {...clearButtonProps}
        ownerState={ownerState}
        disabled={disabled || clearButtonProps?.disabled}
        className={joinClassNames(
          chipsInputClasses.clearButton,
          classes?.clearButton,
          clearButtonProps?.className
        )}
        onClick={(event) => {
          clearButtonProps?.onClick?.(event)
          onClear()
        }}
      >
        <ClearIcon fontSize="small" />
      </ClearButton>
    </EndAdornment>
  )
}
