export type EditedChip = {
  chip: string
  index: number
  chipsCount: number
  isMissing: boolean
}

export function followEditedChip(
  chips: readonly string[],
  editedChip: EditedChip
): EditedChip {
  const { chip, index, chipsCount, isMissing } = editedChip
  const chipAtIndex = chips[index]
  const isSameCount = chips.length === chipsCount

  if (chipAtIndex === chip && isSameCount && !isMissing) {
    return editedChip
  }

  const newIndex = chipAtIndex === chip ? index : chips.indexOf(chip)

  if (newIndex !== -1) {
    return {
      chip,
      index: newIndex,
      chipsCount: chips.length,
      isMissing: false
    }
  }

  if (isMissing) {
    return editedChip
  }

  return isSameCount && chipAtIndex !== undefined
    ? { ...editedChip, chip: chipAtIndex }
    : { ...editedChip, isMissing: true }
}
