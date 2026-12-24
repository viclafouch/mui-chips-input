import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type MuiChipsInputProps, MuiChipsInput } from './index'
import { addChip, deleteChip, typeInInputElement } from './test/utils'

type MuiChipsInputControlledProps = Partial<MuiChipsInputProps>

const MuiChipsInputControlled = ({
  onChange,
  value,
  ...rest
}: MuiChipsInputControlledProps) => {
  const [state, setState] = React.useState<string[]>(value ?? [])

  const handleChange = (newValue: string[]) => {
    setState(newValue)
    onChange?.(newValue)
  }

  return <MuiChipsInput value={state} onChange={handleChange} {...rest} />
}

describe('components/MuiChipsInput', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should display chips', () => {
    const screen = render(<MuiChipsInput value={['foo', 'bar']} />)

    expect(screen.getByTitle('foo')).toBeInTheDocument()
    expect(screen.getByTitle('bar')).toBeInTheDocument()
  })

  it('should call onAddChip when new chip is added', async () => {
    const callbackOnAddChip = vi.fn(() => {})
    const screen = render(
      <MuiChipsInputControlled onAddChip={callbackOnAddChip} />
    )
    await addChip(screen, 'test')

    expect(callbackOnAddChip).toHaveBeenCalledWith('test', 0)
    expect(screen.getByTitle('test')).toBeInTheDocument()
  })

  it('should call onDeleteChip when a chip is deleted', async () => {
    const callbackOnDeleteChip = vi.fn(() => {})
    const screen = render(
      <MuiChipsInputControlled
        value={['test', 'foo', 'bar']}
        onDeleteChip={callbackOnDeleteChip}
      />
    )
    await deleteChip(screen, 1)

    expect(callbackOnDeleteChip).toHaveBeenCalledWith('foo', 1)
    expect(screen.queryByTitle('foo')).not.toBeInTheDocument()
  })

  it('should call onChange when user add chip', async () => {
    const callbackOnChange = vi.fn(() => {})
    const screen = render(
      <MuiChipsInputControlled
        value={['test', 'foo', 'bar']}
        onChange={callbackOnChange}
      />
    )
    await addChip(screen, 'toto')

    expect(callbackOnChange).toHaveBeenCalledWith([
      'test',
      'foo',
      'bar',
      'toto'
    ])
    expect(screen.getByTitle('toto')).toBeInTheDocument()
  })

  it('should call onChange when user delete chip', async () => {
    const callbackOnChange = vi.fn(() => {})
    const screen = render(
      <MuiChipsInputControlled
        value={['test', 'foo', 'bar']}
        onChange={callbackOnChange}
      />
    )
    await deleteChip(screen, 2)

    expect(callbackOnChange).toHaveBeenCalledWith(['test', 'foo'])
    expect(screen.queryByTitle('bar')).not.toBeInTheDocument()
  })

  it('should call onInputChange when user update input', async () => {
    const callbackOnInputChange = vi.fn(() => {})
    const screen = render(
      <MuiChipsInputControlled
        value={['test', 'foo', 'bar']}
        onInputChange={callbackOnInputChange}
      />
    )
    await typeInInputElement(screen, 'query')

    expect(callbackOnInputChange).toHaveBeenLastCalledWith('query')
  })

  it('should not add chip when disabled', async () => {
    const callbackOnChange = vi.fn(() => {})
    const callbackOnAdd = vi.fn(() => {})
    const screen = render(
      <MuiChipsInputControlled
        value={['test', 'foo', 'bar']}
        disabled
        onAddChip={callbackOnAdd}
        onChange={callbackOnChange}
      />
    )
    await addChip(screen, 'toto')

    expect(callbackOnChange).not.toHaveBeenCalled()
    expect(callbackOnAdd).not.toHaveBeenCalled()
  })

  it('should assign inputRef to the input element', () => {
    const inputRef = React.createRef<HTMLInputElement>()
    const screen = render(
      <MuiChipsInput inputRef={inputRef} inputValue="good dogo" />
    )
    const input = screen.getByDisplayValue('good dogo')

    expect(inputRef.current).toBe(input)
  })

  it('should keep inputRef on the input element after a render', () => {
    const inputRef = React.createRef<HTMLInputElement>()
    const screen = render(<MuiChipsInput inputRef={inputRef} value={['foo']} />)

    screen.rerender(
      <MuiChipsInput inputRef={inputRef} value={['foo', 'bar']} />
    )

    expect(inputRef.current).toBe(screen.getByRole('textbox'))
  })

  it('should focus the input when the user edits a chip', async () => {
    const user = userEvent.setup()
    const screen = render(<MuiChipsInput value={['foo']} />)

    await user.dblClick(screen.getByTitle('foo'))

    expect(screen.getByRole('textbox')).toHaveFocus()
  })
})
