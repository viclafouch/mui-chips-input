import type { MuiChipsInputProps } from '@shared/types/mui-chips-input'

type ValidationResult = ReturnType<NonNullable<MuiChipsInputProps['validate']>>

export type ChipVerdict = {
  isValid: boolean
  textErrors: string[]
}

export function getChipVerdict(validation: ValidationResult): ChipVerdict {
  if (typeof validation === 'boolean') {
    return { isValid: validation, textErrors: [] }
  }

  const errors = [validation].flat().filter(({ isError }) => {
    return isError
  })

  return {
    isValid: errors.length === 0,
    textErrors: [
      ...new Set(
        errors.flatMap(({ textError }) => {
          return textError || []
        })
      )
    ]
  }
}
