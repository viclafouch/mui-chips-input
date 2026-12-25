'use client'

import React from 'react'
import { TextFieldChips } from '@components/text-field-chips/text-field-chips'
import { useThemeProps } from '@mui/material/styles'
import { append, removeIndex, updateIndex } from '@shared/helpers/array'
import type {
  MuiChipsInputChip,
  MuiChipsInputProps
} from '@shared/types/mui-chips-input'

const NO_CHIPS: MuiChipsInputChip[] = []

export const MuiChipsInput = (inProps: MuiChipsInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiChipsInput' })
  const {
    value = NO_CHIPS,
    onChange,
    onAddChip,
    onEditChip,
    onDeleteChip,
    ...restTextFieldChipsProps
  } = props

  const handleAddChip = (chip: MuiChipsInputChip) => {
    onAddChip?.(chip, value.length)
    onChange?.(append(value, chip))
  }

  const handleEditChip = (chip: MuiChipsInputChip, chipIndex: number) => {
    onChange?.(updateIndex(value, chipIndex, chip))
    onEditChip?.(chip, chipIndex)
  }

  const handleDeleteChip = (chipIndex: number) => {
    const chip = value[chipIndex]

    if (chip === undefined) {
      return
    }

    onChange?.(removeIndex(value, chipIndex))
    onDeleteChip?.(chip, chipIndex)
  }

  return (
    <TextFieldChips
      {...restTextFieldChipsProps}
      ownerState={props}
      chips={value}
      onAddChip={handleAddChip}
      onEditChip={handleEditChip}
      onDeleteChip={handleDeleteChip}
      onDeleteAllChips={() => {
        onChange?.([])
      }}
    />
  )
}
