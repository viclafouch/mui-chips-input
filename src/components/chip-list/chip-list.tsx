import React from 'react'
import { Chip } from '@components/chip/chip'
import type {
  MuiChipsInputChip,
  MuiChipsInputChipProps,
  MuiChipsInputProps
} from '@shared/types/mui-chips-input'

type ChipListProps = Pick<
  MuiChipsInputChipProps,
  'size' | 'disabled' | 'disableEdition' | 'onEdit' | 'onDelete'
> &
  Pick<MuiChipsInputProps, 'renderChip'> & {
    chips: MuiChipsInputChip[]
    chipIndexEditable: number | null
  }

export const ChipList = ({
  chips,
  chipIndexEditable,
  renderChip,
  ...restChipProps
}: ChipListProps) => {
  return chips.map((chip, index) => {
    const key = `chip-${index}`
    const ChipProps: MuiChipsInputChipProps = {
      ...restChipProps,
      index,
      label: chip,
      title: chip,
      isEditing: index === chipIndexEditable
    }

    return renderChip ? (
      renderChip(Chip, key, ChipProps)
    ) : (
      <Chip key={key} {...ChipProps} />
    )
  })
}
