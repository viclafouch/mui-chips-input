import React from 'react'
import { KEYBOARD_KEY } from '@shared/constants/event'
import type { MuiChipsInputChipProps } from '@shared/types/mui-chips-input'
import { ChipStyled } from './chip.styled'

type ChipProps = MuiChipsInputChipProps

export const Chip = ({
  className,
  index,
  onDelete,
  disabled,
  onEdit,
  isEditing,
  disableEdition,
  ...restChipProps
}: ChipProps) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === KEYBOARD_KEY.enter) {
      onDelete(index)
    }
  }

  const handleDelete = (event: React.SyntheticEvent) => {
    event.preventDefault()
    event.stopPropagation()
    onDelete(index)
  }

  const handleDoubleClick = (event: React.MouseEvent) => {
    const isClickOnLabel =
      'textContent' in event.target &&
      event.target.textContent === restChipProps.label

    if (isClickOnLabel && !disabled) {
      onEdit(index)
    }
  }

  return (
    <ChipStyled
      className={`MuiChipsInput-Chip ${
        isEditing ? 'MuiChipsInput-Chip-Editing' : ''
      } ${className || ''}`}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      onDoubleClick={disableEdition ? undefined : handleDoubleClick}
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onDelete={handleDelete}
      {...restChipProps}
    />
  )
}
