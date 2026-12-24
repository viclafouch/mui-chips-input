import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import EmailIcon from '@mui/icons-material/Email'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  addChip,
  clearAllChips,
  deleteChip,
  getClearAllButton,
  getInputElement,
  queryClearAllButton,
  typeInInputElement
} from '@/test/utils'
import { TextFieldChips } from './text-field-chips'

describe('components/TextFieldChips', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should not crash', () => {
    const screen = render(<TextFieldChips chips={[]} />)

    expect(getInputElement(screen)).toBeInTheDocument()
  })

  it('should display chips', () => {
    const screen = render(<TextFieldChips chips={['foo', 'bar']} />)

    expect(screen.getByTitle('foo')).toBeInTheDocument()
    expect(screen.getByTitle('bar')).toBeInTheDocument()
  })

  it('should call onAddChip when new chip is added with enter key', async () => {
    const user = userEvent.setup()
    const callbackOnAddChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips chips={[]} onAddChip={callbackOnAddChip} />
    )
    await typeInInputElement(screen, 'test')
    await user.keyboard('{enter}')

    expect(callbackOnAddChip).toHaveBeenCalledWith('test')
  })

  it('should call onAddChip when new chip is added with a custom key in string', async () => {
    const user = userEvent.setup()
    const callbackOnAddChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        addOnWhichKey="a"
        chips={[]}
        onAddChip={callbackOnAddChip}
      />
    )
    await typeInInputElement(screen, 'test')
    await user.keyboard('{a}')

    expect(callbackOnAddChip).toHaveBeenCalledWith('test')
  })

  it('should call onAddChip when new chip is added with a custom key in array', async () => {
    const user = userEvent.setup()
    const callbackOnAddChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        addOnWhichKey={['a', 'p']}
        chips={[]}
        onAddChip={callbackOnAddChip}
      />
    )
    await typeInInputElement(screen, 'test')
    await user.keyboard('{p}')

    expect(callbackOnAddChip).toHaveBeenCalledWith('test')
  })

  it('should call onDeleteChip when user click on the svg icon', async () => {
    const callbackOnDeleteChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips chips={['test']} onDeleteChip={callbackOnDeleteChip} />
    )
    await deleteChip(screen, 0)

    expect(callbackOnDeleteChip).toHaveBeenCalledWith(0)
  })

  it('should call onInputChange when user updates the input', async () => {
    const callbackOnInputChange = vi.fn(() => {})
    const screen = render(
      <TextFieldChips chips={['test']} onInputChange={callbackOnInputChange} />
    )
    await typeInInputElement(screen, 'test')

    expect(callbackOnInputChange).toHaveBeenLastCalledWith('test')
  })

  it('should clear input on blur when clearInputOnBlur', async () => {
    const user = userEvent.setup()
    const callbackOnInputChange = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        chips={['test']}
        clearInputOnBlur
        onInputChange={callbackOnInputChange}
      />
    )

    expect(getInputElement(screen)).toHaveValue('')

    await typeInInputElement(screen, 'foo')

    expect(getInputElement(screen)).toHaveValue('foo')

    await user.click(document.body)

    expect(getInputElement(screen)).toHaveValue('')
    expect(callbackOnInputChange).toHaveBeenCalledWith('')
  })

  it('should add chip on blur when addOnBlur', async () => {
    const user = userEvent.setup()
    const callbackOnAddChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips chips={[]} addOnBlur onAddChip={callbackOnAddChip} />
    )

    await typeInInputElement(screen, 'foo')
    await user.click(document.body)

    expect(getInputElement(screen)).toHaveValue('')
    expect(callbackOnAddChip).toHaveBeenCalledWith('foo')
  })

  it('should not clear input on blur when no clearInputOnBlur', async () => {
    const user = userEvent.setup()
    const typedText = 'foo'
    const callbackOnInputChange = vi.fn(() => {})
    const screen = render(
      <TextFieldChips chips={['test']} onInputChange={callbackOnInputChange} />
    )

    expect(getInputElement(screen)).toHaveValue('')

    await typeInInputElement(screen, typedText)

    expect(getInputElement(screen)).toHaveValue(typedText)
    expect(callbackOnInputChange).toHaveBeenCalledTimes(typedText.length)

    await user.click(document.body)

    expect(getInputElement(screen)).toHaveValue(typedText)
    expect(callbackOnInputChange).toHaveBeenCalledTimes(typedText.length)
  })

  it('should show error text on validation failed', async () => {
    const callbackOnAddChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        chips={['test']}
        onAddChip={callbackOnAddChip}
        validate={() => {
          return {
            isError: true,
            textError: 'foo'
          }
        }}
      />
    )

    await addChip(screen, 'bar')

    expect(getInputElement(screen)).toHaveValue('bar')
    expect(callbackOnAddChip).not.toHaveBeenCalled()
    expect(screen.getByText('foo')).toBeInTheDocument()
    expect(screen.getByText('foo').className).toContain('Mui-error')
  })

  it('should show not error text on validation is false', async () => {
    const callbackOnAddChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        chips={['test']}
        onAddChip={callbackOnAddChip}
        validate={() => {
          return false
        }}
      />
    )

    await addChip(screen, 'bar')

    expect(getInputElement(screen)).toHaveValue('bar')
    expect(callbackOnAddChip).not.toHaveBeenCalled()
  })

  it('should reset input when value is only spaces', async () => {
    const callbackOnAddChip = vi.fn(() => {})
    const callbackOnInputChange = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        chips={['test']}
        onInputChange={callbackOnInputChange}
        onAddChip={callbackOnAddChip}
      />
    )

    await addChip(screen, '     ')

    expect(getInputElement(screen)).toHaveValue('')
    expect(callbackOnAddChip).not.toHaveBeenCalled()
    expect(callbackOnInputChange).toHaveBeenLastCalledWith('')
  })

  it('should show clear all chips and can clear all', async () => {
    const callbackOnDeleteAll = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        chips={['test', 'foo', 'bar']}
        onDeleteAllChips={callbackOnDeleteAll}
      />
    )

    expect(getClearAllButton(screen)).toBeVisible()

    await clearAllChips(screen)

    expect(callbackOnDeleteAll).toHaveBeenCalledWith()
  })

  it('should hide clear all chips when no chips', () => {
    const screen = render(<TextFieldChips chips={[]} />)

    expect(getClearAllButton(screen)).not.toBeVisible()
  })

  it('should hide clear all chips when hideClearAll', () => {
    const screen = render(
      <TextFieldChips chips={['test', 'bar']} hideClearAll />
    )

    expect(queryClearAllButton(screen)).not.toBeInTheDocument()
  })
})

describe('components/TextFieldChips edition', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should show chip value and chip in color on double click', async () => {
    const user = userEvent.setup()
    const screen = render(<TextFieldChips chips={['test']} />)

    const chip = screen.getByTitle('test')
    await user.dblClick(chip)

    expect(getInputElement(screen)).toHaveValue('test')
    expect(chip.classList.contains('MuiChipsInput-Chip-Editing')).toBe(true)
  })

  it('should undo editing on re double click', async () => {
    const user = userEvent.setup()
    const screen = render(<TextFieldChips chips={['test']} />)

    const chip = screen.getByTitle('test')
    await user.dblClick(chip)

    expect(getInputElement(screen)).toHaveValue('test')
    expect(chip.classList.contains('MuiChipsInput-Chip-Editing')).toBe(true)

    await user.dblClick(chip)

    expect(getInputElement(screen)).toHaveValue('')
    expect(chip.classList.contains('MuiChipsInput-Chip-Editing')).toBe(false)
  })

  it('should not be able to edit a chip when disableEdition is true', async () => {
    const user = userEvent.setup()
    const screen = render(<TextFieldChips chips={['test']} disableEdition />)

    const chip = screen.getByTitle('test')
    await user.dblClick(chip)

    expect(getInputElement(screen)).toHaveValue('')

    expect(chip.classList.contains('MuiChipsInput-Chip-Editing')).toBe(false)
  })

  it('should update editing chip on click away', async () => {
    const user = userEvent.setup()
    const screen = render(<TextFieldChips chips={['test', 'toto']} />)

    const chip = screen.getByTitle('test')
    await user.dblClick(chip)

    expect(getInputElement(screen)).toHaveValue('test')
    expect(chip.classList.contains('MuiChipsInput-Chip-Editing')).toBe(true)

    const chip2 = screen.getByTitle('toto')
    await user.dblClick(chip2)

    expect(getInputElement(screen)).toHaveValue('toto')
    expect(chip.classList.contains('MuiChipsInput-Chip-Editing')).toBe(false)
    expect(chip2.classList.contains('MuiChipsInput-Chip-Editing')).toBe(true)
  })

  it('should not valid chip on double click', async () => {
    const user = userEvent.setup()
    const callbackValidation = vi.fn(() => {
      return true
    })
    const screen = render(
      <TextFieldChips chips={['test']} validate={callbackValidation} />
    )

    const chip = screen.getByTitle('test')
    await user.dblClick(chip)

    expect(callbackValidation).not.toHaveBeenCalled()
  })

  it('should call onEdit prop', async () => {
    const user = userEvent.setup()
    const callbackOnEditChip = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        chips={['I like']}
        hideClearAll
        onEditChip={callbackOnEditChip}
      />
    )

    const chip = screen.getByTitle('I like')
    await user.dblClick(chip)

    await typeInInputElement(screen, ' apples')

    expect(getInputElement(screen)).toHaveValue('I like apples')

    await user.keyboard('{enter}')

    expect(callbackOnEditChip).toHaveBeenCalledWith('I like apples', 0)
    expect(getInputElement(screen)).toHaveValue('')
    expect(chip.classList.contains('MuiChipsInput-Chip-Editing')).toBe(false)
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })

  it('should apply custom chip props when using renderChip', () => {
    const screen = render(
      <TextFieldChips
        chips={['test']}
        renderChip={(ChipComponent, key, ChipProps) => {
          return (
            <ChipComponent
              key={key}
              {...ChipProps}
              deleteIcon={<EmailIcon titleAccess="Email" />}
            />
          )
        }}
      />
    )

    expect(screen.getByRole('img', { name: 'Email' })).toBeInTheDocument()
  })

  it('should control the input value', async () => {
    const callbackOnInputChange = vi.fn(() => {})
    const screen = render(
      <TextFieldChips
        chips={['test']}
        onInputChange={callbackOnInputChange}
        inputValue="Hello world"
      />
    )

    expect(getInputElement(screen)).toHaveValue('Hello world')

    await typeInInputElement(screen, ' ')

    expect(callbackOnInputChange).toHaveBeenCalledWith('Hello world ')
  })
})
