import React from 'react'
import { chipClasses } from '@mui/material/Chip'
import { chipsInputClasses } from '@shared/constants/classes'
import { KEYBOARD_KEY } from '@shared/constants/event'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiChipsInputChipOwnerState } from '@shared/types/mui-chips-input'
import { ChipStyled } from './chip.styled'

type ChipProps = {
  ownerState: MuiChipsInputChipOwnerState
  onEdit: () => void
  onDelete: () => void
}

function matchIsDeleteIcon(target: EventTarget): boolean {
  return (
    target instanceof Element &&
    target.closest(`.${chipClasses.deleteIcon}`) !== null
  )
}

export const Chip = ({ ownerState, onEdit, onDelete }: ChipProps) => {
  const {
    chip,
    isEditing,
    size,
    disabled,
    disableEditing,
    classes,
    slots,
    slotProps
  } = ownerState
  const ChipSlot = slots?.chip ?? ChipStyled
  const chipProps = resolveSlotProps(slotProps?.chip, ownerState)
  const isDisabled = disabled || Boolean(chipProps?.disabled)
  const isEditable = !isDisabled && !disableEditing

  return (
    <ChipSlot
      size={size}
      label={chip}
      title={chip}
      tabIndex={isDisabled ? -1 : 0}
      {...chipProps}
      disabled={isDisabled}
      ownerState={ownerState}
      className={joinClassNames(
        chipsInputClasses.chip,
        isEditing && chipsInputClasses.chipEditing,
        classes?.chip,
        isEditing && classes?.chipEditing,
        chipProps?.className
      )}
      onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => {
        chipProps?.onKeyDown?.(event)

        if (isEditable && event.key === KEYBOARD_KEY.enter) {
          onEdit()
        }
      }}
      onDoubleClick={(event: React.MouseEvent<HTMLDivElement>) => {
        chipProps?.onDoubleClick?.(event)

        if (isEditable && !matchIsDeleteIcon(event.target)) {
          onEdit()
        }
      }}
      onDelete={(event: React.SyntheticEvent) => {
        chipProps?.onDelete?.(event)

        if (!isDisabled) {
          onDelete()
        }
      }}
    />
  )
}
