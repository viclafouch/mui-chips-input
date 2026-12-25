import React from 'react'
import { ChipList } from '@components/chip-list/chip-list'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import IconButton from '@mui/material/IconButton'
import type { TextFieldProps } from '@mui/material/TextField'
import { mergeSlotProps, useForkRef } from '@mui/material/utils'
import {
  COMPOSITION_END_WINDOW_MS,
  KEYBOARD_KEY
} from '@shared/constants/event'
import { CloseIcon } from '@shared/constants/icons'
import { prependStartAdornment } from '@shared/helpers/slot-props'
import { getChipVerdict } from '@shared/helpers/validation'
import type {
  MuiChipsInputChip,
  MuiChipsInputProps
} from '@shared/types/mui-chips-input'
import { EndAdornment, Root, TextError } from './text-field-chips.styled'

type TextFieldChipsProps = TextFieldProps &
  Pick<
    MuiChipsInputProps,
    | 'addOnWhichKey'
    | 'disableDeleteOnBackspace'
    | 'disableEdition'
    | 'hideClearAll'
    | 'inputValue'
    | 'onInputChange'
    | 'renderChip'
    | 'validate'
  > & {
    ownerState: object
    chips: MuiChipsInputChip[]
    onAddChip?: (chip: MuiChipsInputChip) => void
    onEditChip?: (chip: MuiChipsInputChip, chipIndex: number) => void
    onDeleteChip?: (chipIndex: number) => void
    onDeleteAllChips?: () => void
    clearInputOnBlur?: boolean
    addOnBlur?: boolean
  }

export const TextFieldChips = ({
  ownerState,
  chips,
  onAddChip,
  onEditChip,
  onDeleteChip,
  onInputChange,
  disabled,
  clearInputOnBlur,
  addOnBlur,
  validate,
  error,
  helperText,
  hideClearAll,
  slotProps,
  size,
  disableDeleteOnBackspace,
  disableEdition,
  className,
  renderChip,
  addOnWhichKey,
  onFocus,
  onCompositionEnd,
  onKeyDown,
  onDeleteAllChips,
  inputRef: inputRefFromProps,
  inputValue: inputValueControlled,
  ...restTextFieldProps
}: TextFieldChipsProps) => {
  const [inputValueUncontrolled, setInputValueUncontrolled] = React.useState('')
  const [textErrors, setTextErrors] = React.useState<string[]>([])
  const [chipIndexEditable, setChipIndexEditable] = React.useState<
    number | null
  >(null)
  const [isFocusing, setIsFocusing] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const compositionEndRef = React.useRef(Number.NEGATIVE_INFINITY)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)
  const inputValue = inputValueControlled ?? inputValueUncontrolled

  const updateInputValue = (newInputValue: string) => {
    onInputChange?.(newInputValue)
    setInputValueUncontrolled(newInputValue)
  }

  const resetInput = () => {
    setTextErrors([])
    setChipIndexEditable(null)
    updateInputValue('')
  }

  const submitInputValue = () => {
    if (disabled) {
      return
    }

    const chip = inputValue.trim()

    if (chip === '') {
      resetInput()

      return
    }

    const { isValid, textErrors: newTextErrors } = getChipVerdict(
      validate ? validate(chip) : true
    )

    if (!isValid) {
      setTextErrors(newTextErrors)

      return
    }

    if (chipIndexEditable === null) {
      onAddChip?.(chip)
    } else {
      onEditChip?.(chip, chipIndexEditable)
    }

    resetInput()
  }

  const handleClickAway = () => {
    if (!isFocusing) {
      return
    }

    setIsFocusing(false)

    if (chipIndexEditable !== null || clearInputOnBlur) {
      resetInput()
    } else if (addOnBlur && inputValue !== '') {
      submitInputValue()
    }
  }

  const matchIsKeyToAdd = (event: React.KeyboardEvent) => {
    const isEndOfComposition =
      Math.abs(event.timeStamp - compositionEndRef.current) <
      COMPOSITION_END_WINDOW_MS
    const isComposing = event.nativeEvent.isComposing || isEndOfComposition

    return (
      !isComposing &&
      [addOnWhichKey || KEYBOARD_KEY.enter].flat().includes(event.key)
    )
  }

  const deleteLastChip = () => {
    const lastChipIndex = chips.length - 1
    onDeleteChip?.(lastChipIndex)

    if (chipIndexEditable === lastChipIndex) {
      setChipIndexEditable(null)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (matchIsKeyToAdd(event)) {
      event.preventDefault()

      if (inputValue !== '') {
        submitInputValue()
      }
    } else if (event.key === KEYBOARD_KEY.tab) {
      handleClickAway()
    } else if (
      event.key === KEYBOARD_KEY.backspace &&
      inputValue === '' &&
      chips.length > 0 &&
      !disableDeleteOnBackspace
    ) {
      deleteLastChip()
    }
  }

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    onFocus?.(event)
    setIsFocusing(true)
  }

  const handleClearAll = () => {
    onDeleteAllChips?.()
    resetInput()
  }

  const handleEdit = (chipIndex: number) => {
    if (disabled || disableEdition) {
      return
    }

    const chip = chips[chipIndex]

    if (chipIndex === chipIndexEditable || chip === undefined) {
      resetInput()
    } else {
      updateInputValue(chip)
      setChipIndexEditable(chipIndex)
      setTextErrors([])
    }

    inputRef.current?.focus()
  }

  const handleDeleteChip = (chipIndex: number) => {
    if (disabled) {
      return
    }

    onDeleteChip?.(chipIndex)

    if (chipIndexEditable !== null) {
      resetInput()
    }
  }

  const hasChips = chips.length > 0
  const hasTextErrors = textErrors.length > 0
  const chipList = hasChips ? (
    <ChipList
      chips={chips}
      chipIndexEditable={chipIndexEditable}
      size={size}
      disabled={disabled}
      disableEdition={disableEdition}
      renderChip={renderChip}
      onEdit={handleEdit}
      onDelete={handleDeleteChip}
    />
  ) : null

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Root
        placeholder="Type and press enter"
        {...restTextFieldProps}
        ownerState={ownerState}
        value={inputValue}
        onChange={(event) => {
          updateInputValue(event.target.value)
        }}
        className={`MuiChipsInput-TextField ${className || ''}`}
        size={size}
        disabled={disabled}
        inputRef={handleInputRef}
        onFocus={handleFocus}
        onCompositionEnd={(event) => {
          onCompositionEnd?.(event)
          compositionEndRef.current = event.timeStamp
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)

          if (event.target === inputRef.current) {
            handleKeyDown(event)
          }
        }}
        error={hasTextErrors || error}
        helperText={
          hasTextErrors
            ? textErrors.map((textError) => {
                return <TextError key={textError}>{textError}</TextError>
              })
            : helperText
        }
        slotProps={{
          ...slotProps,
          formHelperText: mergeSlotProps(slotProps?.formHelperText, {
            role: hasTextErrors ? 'alert' : undefined
          }),
          htmlInput: mergeSlotProps(slotProps?.htmlInput, {
            enterKeyHint: 'done'
          }),
          input: mergeSlotProps(
            prependStartAdornment(slotProps?.input, chipList),
            {
              endAdornment: hideClearAll ? null : (
                <EndAdornment
                  style={{ visibility: hasChips ? 'visible' : 'hidden' }}
                >
                  <IconButton
                    aria-label="Clear"
                    title="Clear"
                    disabled={disabled}
                    size="small"
                    onClick={handleClearAll}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </EndAdornment>
              )
            }
          )
        }}
      />
    </ClickAwayListener>
  )
}
