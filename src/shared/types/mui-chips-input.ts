import type React from 'react'
import type { ChipProps } from '@mui/material/Chip'
import type { IconButtonProps } from '@mui/material/IconButton'
import type { SvgIconProps } from '@mui/material/SvgIcon'
import type { TextFieldProps } from '@mui/material/TextField'
import type { MuiChipsInputClasses } from '@shared/constants/classes'
import type { SlotPropsOf } from '@shared/helpers/slots'

type BaseTextFieldProps = Omit<
  TextFieldProps,
  | 'classes'
  | 'defaultValue'
  | 'inputProps'
  | 'InputProps'
  | 'multiline'
  | 'onChange'
  | 'select'
  | 'slotProps'
  | 'slots'
  | 'type'
  | 'value'
>

export type MuiChipsInputValidation = {
  isError: boolean
  textError: string
}

export type MuiChipsInputProps = BaseTextFieldProps & {
  value?: string[]
  defaultValue?: string[]
  inputValue?: string
  addOnKey?: string | string[]
  blurBehavior?: 'keep' | 'clear' | 'add'
  disableEditing?: boolean
  disableDeleteOnBackspace?: boolean
  hideClearButton?: boolean
  classes?: Partial<MuiChipsInputClasses>
  onChange?: (value: string[]) => void
  onInputChange?: (inputValue: string) => void
  onAddChip?: (chip: string, index: number) => void
  onEditChip?: (chip: string, index: number) => void
  onDeleteChip?: (chip: string, index: number) => void
  validate?: (
    chip: string
  ) => boolean | MuiChipsInputValidation | MuiChipsInputValidation[]
  slots?: TextFieldProps['slots'] & {
    chip?: React.ElementType<
      ChipProps & { ownerState: MuiChipsInputChipOwnerState }
    >
    clearIcon?: React.ElementType<SvgIconProps>
  }
  slotProps?: TextFieldProps['slotProps'] & {
    chip?: SlotPropsOf<ChipProps, MuiChipsInputChipOwnerState>
    clearButton?: SlotPropsOf<IconButtonProps, MuiChipsInputOwnerState>
  }
}

export type MuiChipsInputOwnerState = MuiChipsInputProps & {
  blurBehavior: 'keep' | 'clear' | 'add'
  disabled: boolean
  disableEditing: boolean
  disableDeleteOnBackspace: boolean
  hideClearButton: boolean
  value: string[]
}

export type MuiChipsInputChipOwnerState = MuiChipsInputOwnerState & {
  chip: string
  index: number
  isEditing: boolean
}
