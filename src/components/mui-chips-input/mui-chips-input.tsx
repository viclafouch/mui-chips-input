'use client'

import React from 'react'
import { TextFieldChips } from '@components/text-field-chips/text-field-chips'
import { useThemeProps } from '@mui/material/styles'
import { useControlled } from '@mui/material/utils'
import { append, removeIndex, updateIndex } from '@shared/helpers/array'
import type { MuiChipsInputProps } from '@shared/types/mui-chips-input'

const NO_CHIPS: string[] = []

export const MuiChipsInput = (inProps: MuiChipsInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiChipsInput' })
  const {
    value: valueFromProps,
    defaultValue = NO_CHIPS,
    name,
    onChange,
    onAddChip,
    onEditChip,
    onDeleteChip,
    inputValue: _inputValue,
    onInputChange: _onInputChange,
    addOnKey: _addOnKey,
    blurBehavior = 'keep',
    disabled = false,
    disableEditing = false,
    disableDeleteOnBackspace = false,
    hideClearButton = false,
    validate: _validate,
    classes: _classes,
    slots: _slots,
    slotProps: _slotProps,
    ...restTextFieldProps
  } = props
  const [value, setValue] = useControlled({
    controlled: valueFromProps,
    default: defaultValue,
    name: 'MuiChipsInput',
    state: 'value'
  })

  const updateValue = (newValue: string[]) => {
    setValue(newValue)
    onChange?.(newValue)
  }

  return (
    <>
      <TextFieldChips
        {...restTextFieldProps}
        disabled={disabled}
        ownerState={{
          ...props,
          value,
          blurBehavior,
          disabled,
          disableEditing,
          disableDeleteOnBackspace,
          hideClearButton
        }}
        onReset={() => {
          setValue(defaultValue)
        }}
        onAddChip={(chip) => {
          updateValue(append(value, chip))
          onAddChip?.(chip, value.length)
        }}
        onEditChip={(chip, index) => {
          updateValue(updateIndex(value, index, chip))
          onEditChip?.(chip, index)
        }}
        onDeleteChip={(index) => {
          updateValue(removeIndex(value, index))
          onDeleteChip?.(value[index] ?? '', index)
        }}
        onDeleteAllChips={() => {
          updateValue([])
        }}
      />
      {name
        ? value.map((chip, index) => {
            const key = `value-${index}`

            return (
              <input
                key={key}
                type="hidden"
                name={name}
                value={chip}
                disabled={disabled}
              />
            )
          })
        : null}
    </>
  )
}
