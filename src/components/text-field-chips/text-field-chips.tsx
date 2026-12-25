import React from 'react'
import { Chip } from '@components/chip/chip'
import { ClearAdornment } from '@components/clear-adornment/clear-adornment'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import type { TextFieldProps } from '@mui/material/TextField'
import { mergeSlotProps, useControlled, useForkRef } from '@mui/material/utils'
import { chipsInputClasses } from '@shared/constants/classes'
import {
  COMPOSITION_END_WINDOW_MS,
  KEYBOARD_KEY
} from '@shared/constants/event'
import { type EditedChip, followEditedChip } from '@shared/helpers/edited-chip'
import { prependStartAdornment } from '@shared/helpers/slot-props'
import { joinClassNames } from '@shared/helpers/slots'
import { getChipVerdict } from '@shared/helpers/validation'
import { useFormReset } from '@shared/hooks/use-form-reset'
import type { MuiChipsInputOwnerState } from '@shared/types/mui-chips-input'
import { Root, TextError } from './text-field-chips.styled'

type TextFieldChipsProps = TextFieldProps & {
  ownerState: MuiChipsInputOwnerState
  onAddChip: (chip: string) => void
  onEditChip: (chip: string, index: number) => void
  onDeleteChip: (index: number) => void
  onDeleteAllChips: () => void
  onReset: () => void
}

export const TextFieldChips = ({
  ownerState,
  onAddChip,
  onEditChip,
  onDeleteChip,
  onDeleteAllChips,
  onReset,
  error,
  helperText,
  onFocus,
  onCompositionEnd,
  onKeyDown,
  inputRef: inputRefFromProps,
  ...restTextFieldProps
}: TextFieldChipsProps) => {
  const {
    value: chips,
    inputValue: inputValueFromProps,
    onInputChange,
    addOnKey,
    blurBehavior,
    disabled,
    disableDeleteOnBackspace,
    hideClearButton,
    validate,
    classes,
    slots,
    slotProps
  } = ownerState
  const [inputValue, setInputValue] = useControlled({
    controlled: inputValueFromProps,
    default: '',
    name: 'MuiChipsInput',
    state: 'inputValue'
  })
  const [textErrors, setTextErrors] = React.useState<string[]>([])
  const [editedChip, setEditedChip] = React.useState<EditedChip | null>(null)
  const followedChip = editedChip && followEditedChip(chips, editedChip)
  const chipIndexEditable =
    followedChip && !followedChip.isMissing ? followedChip.index : null

  if (followedChip !== editedChip) {
    setEditedChip(followedChip)
  }

  const [isFocusing, setIsFocusing] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const compositionEndRef = React.useRef(Number.NEGATIVE_INFINITY)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)

  useFormReset(inputRef, () => {
    onReset()
    setInputValue('')
    setTextErrors([])
    setEditedChip(null)
  })

  const updateInputValue = (newInputValue: string) => {
    onInputChange?.(newInputValue)
    setInputValue(newInputValue)
  }

  const resetInput = () => {
    setTextErrors([])
    setEditedChip(null)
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
      onAddChip(chip)
    } else {
      onEditChip(chip, chipIndexEditable)
    }

    resetInput()
  }

  const handleClickAway = () => {
    if (!isFocusing) {
      return
    }

    setIsFocusing(false)

    if (editedChip || blurBehavior === 'clear') {
      resetInput()
    } else if (blurBehavior === 'add' && inputValue !== '') {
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
      [addOnKey || KEYBOARD_KEY.enter].flat().includes(event.key)
    )
  }

  const deleteLastChip = () => {
    const lastChipIndex = chips.length - 1
    onDeleteChip(lastChipIndex)

    if (chipIndexEditable === lastChipIndex) {
      setEditedChip(null)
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
    onDeleteAllChips()
    resetInput()
  }

  const handleEdit = (chipIndex: number) => {
    const chip = chips[chipIndex]

    if (chipIndex === chipIndexEditable || chip === undefined) {
      resetInput()
    } else {
      updateInputValue(chip)
      setEditedChip({
        chip,
        index: chipIndex,
        chipsCount: chips.length,
        isMissing: false
      })
      setTextErrors([])
    }

    inputRef.current?.focus()
  }

  const handleDeleteChip = (chipIndex: number) => {
    if (disabled) {
      return
    }

    onDeleteChip(chipIndex)

    if (editedChip) {
      resetInput()
    }
  }

  const hasChips = chips.length > 0
  const hasTextErrors = textErrors.length > 0
  const chipList = hasChips
    ? chips.map((chip, index) => {
        const key = `chip-${index}`

        return (
          <Chip
            key={key}
            ownerState={{
              ...ownerState,
              chip,
              index,
              isEditing: index === chipIndexEditable
            }}
            onEdit={() => {
              handleEdit(index)
            }}
            onDelete={() => {
              handleDeleteChip(index)
            }}
          />
        )
      })
    : null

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
        className={joinClassNames(
          chipsInputClasses.root,
          classes?.root,
          restTextFieldProps.className
        )}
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
        slots={slots}
        slotProps={{
          ...slotProps,
          formHelperText: mergeSlotProps(slotProps?.formHelperText, {
            role: hasTextErrors ? 'alert' : undefined
          }),
          htmlInput: mergeSlotProps(slotProps?.htmlInput, {
            enterKeyHint: 'done',
            required: restTextFieldProps.required && !hasChips
          }),
          input: mergeSlotProps(
            prependStartAdornment(slotProps?.input, chipList),
            {
              endAdornment: hideClearButton ? null : (
                <ClearAdornment
                  ownerState={ownerState}
                  onClear={handleClearAll}
                />
              )
            }
          )
        }}
      />
    </ClickAwayListener>
  )
}
