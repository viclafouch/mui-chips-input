import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import {
  chipsInputClasses,
  MuiChipsInput,
  type MuiChipsInputProps
} from './index'

const LABEL_LEADING = 3

type ControlledChipsInputProps = MuiChipsInputProps

const ControlledChipsInput = ({
  value,
  onChange,
  ...restProps
}: ControlledChipsInputProps) => {
  const [chips, setChips] = React.useState<string[]>(value ?? [])

  return (
    <>
      <MuiChipsInput
        {...restProps}
        value={chips}
        onChange={(newChips) => {
          setChips(newChips)
          onChange?.(newChips)
        }}
      />
      <button type="button">Outside</button>
    </>
  )
}

function getInput() {
  return page.getByRole('textbox')
}

function getChip(chip: string) {
  return page.getByTitle(chip, { exact: true })
}

async function typeText(text: string) {
  await getInput().click()
  await userEvent.keyboard(text)
}

async function clickOutside() {
  await page.getByRole('button', { name: 'Outside' }).click()
}

async function deleteChip(chip: string) {
  await getChip(chip).getByTestId('CancelIcon').click()
}

const ActionForm = () => {
  const [message, action] = React.useActionState(() => {
    return 'Sent'
  }, 'Draft')

  return (
    <form action={action}>
      <MuiChipsInput
        inputRef={(element: HTMLElement | null) => {
          element?.setAttribute('data-message', message)
        }}
      />
      <button type="submit">Send</button>
      <output>{message}</output>
    </form>
  )
}

describe('components/MuiChipsInput chips', () => {
  it('should add a chip with Enter', async () => {
    const handleAddChip = vi.fn(() => {})
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput
        value={['foo']}
        onAddChip={handleAddChip}
        onChange={handleChange}
      />
    )
    await typeText(' bar {Enter}')

    expect(handleAddChip).toHaveBeenCalledWith('bar', 1)
    expect(handleChange).toHaveBeenCalledWith(['foo', 'bar'])
    await expect.element(getChip('bar')).toBeVisible()
    await expect.element(getInput()).toHaveValue('')
  })

  it.each(['a', ['a', 'p']])(
    'should add a chip with the custom key %s',
    async (addOnKey) => {
      const handleAddChip = vi.fn(() => {})
      await render(
        <ControlledChipsInput addOnKey={addOnKey} onAddChip={handleAddChip} />
      )
      await typeText('testa')

      expect(handleAddChip).toHaveBeenCalledWith('test', 0)
    }
  )

  it('should add no chip with the Enter that ends an IME composition', async () => {
    const handleAddChip = vi.fn(() => {})
    await render(<ControlledChipsInput onAddChip={handleAddChip} />)
    await typeText('ni')
    const input = getInput().element()
    input.dispatchEvent(
      new CompositionEvent('compositionend', { bubbles: true })
    )
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })
    )

    expect(handleAddChip).not.toHaveBeenCalled()
    await expect.element(getInput()).toHaveValue('ni')
  })

  it('should add no chip from spaces alone', async () => {
    const handleAddChip = vi.fn(() => {})
    await render(<ControlledChipsInput onAddChip={handleAddChip} />)
    await typeText('   {Enter}')

    expect(handleAddChip).not.toHaveBeenCalled()
    await expect.element(getInput()).toHaveValue('')
  })

  it('should delete the chip whose icon is clicked', async () => {
    const handleDeleteChip = vi.fn(() => {})
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput
        value={['test', 'foo', 'bar']}
        onDeleteChip={handleDeleteChip}
        onChange={handleChange}
      />
    )
    await deleteChip('foo')

    expect(handleDeleteChip).toHaveBeenCalledWith('foo', 1)
    expect(handleChange).toHaveBeenCalledWith(['test', 'bar'])
  })

  it('should not edit the chip that takes the place of a deleted one', async () => {
    await render(<ControlledChipsInput value={['a', 'b', 'c', 'd']} />)
    await getChip('a').getByTestId('CancelIcon').dblClick()

    await expect.element(getChip('b')).not.toBeInTheDocument()
    await expect.element(getInput()).toHaveValue('')
  })

  it('should require a chip, not a text', async () => {
    const { rerender } = await render(<MuiChipsInput required value={[]} />)

    await expect.element(getInput()).toBeInvalid()

    await rerender(<MuiChipsInput required value={['foo']} />)

    await expect.element(getInput()).toBeValid()
  })

  it('should delete the last chip with Backspace in an empty input', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput value={['foo', 'bar']} onChange={handleChange} />
    )
    await typeText('a{Backspace}')

    expect(handleChange).not.toHaveBeenCalled()

    await userEvent.keyboard('{Backspace}')

    expect(handleChange).toHaveBeenCalledWith(['foo'])
  })

  it('should clear every chip with the button, hidden when there is none', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput value={['foo', 'bar']} onChange={handleChange} />
    )
    await page.getByRole('button', { name: 'Clear' }).click()

    expect(handleChange).toHaveBeenCalledWith([])
    await expect.element(page.getByTitle('Clear')).not.toBeVisible()
  })

  it('should render no clear button with hideClearButton', async () => {
    await render(<ControlledChipsInput value={['foo']} hideClearButton />)

    expect(page.getByTitle('Clear').elements()).toHaveLength(0)
  })

  it('should not change when disabled', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput value={['foo']} disabled onChange={handleChange} />
    )

    await expect.element(getInput()).toBeDisabled()

    const chip = getChip('foo').element()
    chip.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })
    )

    expect(handleChange).not.toHaveBeenCalled()
  })

  it('should customize each chip with slotProps, or replace it with slots', async () => {
    const { rerender } = await render(
      <MuiChipsInput
        value={['foo', 'bar']}
        slotProps={{
          chip: ({ chip, index }) => {
            return { label: `${index}:${chip}`, className: 'mine' }
          }
        }}
      />
    )

    await expect.element(page.getByText('1:bar')).toBeVisible()
    await expect.element(getChip('bar')).toHaveClass('mine')

    await rerender(
      <MuiChipsInput
        value={['foo']}
        slots={{
          chip: ({ label }) => {
            return <b>{label}!</b>
          }
        }}
      />
    )

    await expect.element(page.getByText('foo!')).toBeVisible()
  })

  it('should keep its own chips and send them with the form', async () => {
    await render(
      <form>
        <MuiChipsInput name="tags" defaultValue={['foo']} />
      </form>
    )
    await typeText('bar{Enter}')
    const [form] = document.forms

    expect(new FormData(form).getAll('tags')).toStrictEqual(['foo', 'bar'])

    form?.reset()

    await expect.element(getChip('bar')).not.toBeInTheDocument()
    await expect.element(getChip('foo')).toBeVisible()
  })

  it('should reset after the action of the form', async () => {
    await render(<ActionForm />)
    await typeText('foo{Enter}')
    await page.getByRole('button', { name: 'Send' }).click()

    await expect.element(page.getByText('Sent')).toBeVisible()
    await expect.element(getChip('foo')).not.toBeInTheDocument()
  })

  it('should keep its chips when the reset of the form is prevented', async () => {
    await render(
      <>
        <form
          onReset={(event) => {
            event.preventDefault()
          }}
        >
          <MuiChipsInput defaultValue={['foo']} />
        </form>
        <form>
          <MuiChipsInput defaultValue={['bar']} />
        </form>
      </>
    )
    await deleteChip('foo')
    await deleteChip('bar')

    for (const form of document.forms) {
      form.reset()
    }

    await expect.element(getChip('bar')).toBeVisible()
    await expect.element(getChip('foo')).not.toBeInTheDocument()
  })
})

describe('components/MuiChipsInput input', () => {
  it('should control the input value', async () => {
    const handleInputChange = vi.fn(() => {})
    await render(
      <MuiChipsInput inputValue="Hello" onInputChange={handleInputChange} />
    )
    await typeText('{End}!')

    expect(handleInputChange).toHaveBeenCalledWith('Hello!')
    await expect.element(getInput()).toHaveValue('Hello')
  })

  it('should keep the typed text on blur by default', async () => {
    await render(<ControlledChipsInput />)
    await typeText('foo')
    await clickOutside()

    await expect.element(getInput()).toHaveValue('foo')
  })

  it('should clear the typed text on blur that clears', async () => {
    const handleInputChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput
        blurBehavior="clear"
        onInputChange={handleInputChange}
      />
    )
    await typeText('foo')
    await clickOutside()

    await expect.element(getInput()).toHaveValue('')
    expect(handleInputChange).toHaveBeenLastCalledWith('')
  })

  it.each([clickOutside, userEvent.tab])(
    'should add the typed text on blur with blurBehavior="add"',
    async (leaveInput) => {
      const handleChange = vi.fn(() => {})
      await render(
        <ControlledChipsInput blurBehavior="add" onChange={handleChange} />
      )
      await typeText('foo')
      await leaveInput()

      expect(handleChange).toHaveBeenCalledTimes(1)
      expect(handleChange).toHaveBeenCalledWith(['foo'])
    }
  )
})

describe('components/MuiChipsInput disabled while typing', () => {
  it('should not add the typed text on blur', async () => {
    const handleChange = vi.fn(() => {})
    const { rerender } = await render(
      <ControlledChipsInput blurBehavior="add" onChange={handleChange} />
    )
    await typeText('foo')
    await rerender(
      <ControlledChipsInput
        blurBehavior="add"
        disabled
        onChange={handleChange}
      />
    )
    await clickOutside()

    expect(handleChange).not.toHaveBeenCalled()
  })
})

describe('components/MuiChipsInput validation', () => {
  it('should refuse a chip without a text when validate returns false', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput
        onChange={handleChange}
        validate={() => {
          return false
        }}
      />
    )
    await typeText('foo{Enter}')

    expect(handleChange).not.toHaveBeenCalled()
    await expect.element(getInput()).toHaveValue('foo')
  })

  it('should keep the helper text when the error has no text', async () => {
    await render(
      <ControlledChipsInput
        helperText="Helper"
        validate={() => {
          return { isError: true, textError: '' }
        }}
      />
    )
    await typeText('foo{Enter}')

    await expect.element(getInput()).toHaveValue('foo')
    await expect.element(getInput()).toHaveAttribute('aria-invalid', 'false')
    await expect.element(page.getByText('Helper')).toBeVisible()
  })

  it('should announce the error of a refused chip, then forget it', async () => {
    await render(
      <ControlledChipsInput
        helperText="Helper"
        validate={(chip) => {
          return { isError: chip === 'foo', textError: 'No foo' }
        }}
      />
    )
    await typeText('foo{Enter}')

    await expect.element(page.getByRole('alert')).toHaveTextContent('No foo')
    await expect.element(getInput()).toHaveAttribute('aria-invalid', 'true')

    await typeText('d{Enter}')

    await expect.element(getChip('food')).toBeVisible()
    await expect.element(page.getByText('Helper')).toBeVisible()
  })

  it('should show every error when validate returns several results', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledChipsInput
        onChange={handleChange}
        validate={(chip) => {
          return [
            { isError: chip.includes('@'), textError: 'No @' },
            { isError: chip.includes('#'), textError: 'No #' },
            { isError: chip.includes('!'), textError: 'No !' }
          ]
        }}
      />
    )
    await typeText('a@#{Enter}')

    expect(handleChange).not.toHaveBeenCalled()
    await expect.element(page.getByText('No @')).toBeVisible()
    await expect.element(page.getByText('No #')).toBeVisible()
    expect(page.getByText('No !').elements()).toHaveLength(0)

    await typeText('{Backspace}{Backspace}{Enter}')

    expect(handleChange).toHaveBeenCalledWith(['a'])
  })
})

describe('components/MuiChipsInput edition', () => {
  it('should edit a chip on double click, with the focus in the input', async () => {
    const handleEditChip = vi.fn(() => {})
    const validate = vi.fn(() => {
      return true
    })
    await render(
      <ControlledChipsInput
        value={['I like']}
        validate={validate}
        onEditChip={handleEditChip}
      />
    )
    await getChip('I like').dblClick()

    await expect.element(getInput()).toHaveFocus()
    await expect.element(getInput()).toHaveValue('I like')
    expect(validate).not.toHaveBeenCalled()

    await userEvent.keyboard('{End} apples{Enter}')

    expect(handleEditChip).toHaveBeenCalledWith('I like apples', 0)
    await expect.element(getChip('I like apples')).toBeVisible()
    await expect.element(getInput()).toHaveValue('')
  })

  it('should edit the focused chip with Enter', async () => {
    await render(<ControlledChipsInput value={['foo']} />)
    getChip('foo').element().focus()
    await userEvent.keyboard('{Enter}')

    await expect.element(getInput()).toHaveFocus()
    await expect.element(getInput()).toHaveValue('foo')
  })

  it('should stop the edition on a second double click', async () => {
    await render(<ControlledChipsInput value={['foo']} />)
    await getChip('foo').dblClick()

    await expect
      .element(getChip('foo'))
      .toHaveClass(chipsInputClasses.chipEditing)

    await getChip('foo').dblClick()

    await expect
      .element(getChip('foo'))
      .not.toHaveClass(chipsInputClasses.chipEditing)
    await expect.element(getInput()).toHaveValue('')
  })

  it('should edit the other chip that receives a double click', async () => {
    await render(<ControlledChipsInput value={['foo', 'bar']} />)
    await getChip('foo').dblClick()
    await getChip('bar').dblClick()

    await expect.element(getInput()).toHaveValue('bar')
    await expect
      .element(getChip('foo'))
      .not.toHaveClass(chipsInputClasses.chipEditing)
  })

  it.each([
    { chips: ['bar', 'baz'], expected: ['bar!', 'baz'] },
    { chips: ['foo', 'baz'], expected: ['foo', 'baz', 'bar!'] },
    { chips: ['foo', 'BAR', 'baz'], expected: ['foo', 'bar!', 'baz'] }
  ])(
    'should edit no other chip when the parent changes the chips to $chips',
    async ({ chips, expected }) => {
      const handleChange = vi.fn(() => {})
      const { rerender } = await render(
        <MuiChipsInput value={['foo', 'bar', 'baz']} onChange={handleChange} />
      )
      await getChip('bar').dblClick()
      await rerender(<MuiChipsInput value={chips} onChange={handleChange} />)
      await userEvent.keyboard('{End}!{Enter}')

      expect(handleChange).toHaveBeenCalledTimes(1)
      expect(handleChange).toHaveBeenCalledWith(expected)
    }
  )

  it('should not edit the chip that the parent adds after it removed the edited one', async () => {
    const handleChange = vi.fn(() => {})
    const { rerender } = await render(
      <MuiChipsInput value={['foo', 'bar']} onChange={handleChange} />
    )
    await getChip('foo').dblClick()
    await rerender(<MuiChipsInput value={['bar']} onChange={handleChange} />)
    await rerender(
      <MuiChipsInput value={['baz', 'bar']} onChange={handleChange} />
    )
    await userEvent.keyboard('{End}!{Enter}')

    expect(handleChange).toHaveBeenCalledWith(['baz', 'bar', 'foo!'])
  })

  it('should edit a chip that the parent removes for a moment', async () => {
    const handleChange = vi.fn(() => {})
    const { rerender } = await render(
      <MuiChipsInput value={['foo', 'bar']} onChange={handleChange} />
    )
    await getChip('bar').dblClick()
    await rerender(<MuiChipsInput value={[]} onChange={handleChange} />)
    await rerender(
      <MuiChipsInput value={['foo', 'bar']} onChange={handleChange} />
    )
    await userEvent.keyboard('{End}!{Enter}')

    expect(handleChange).toHaveBeenCalledWith(['foo', 'bar!'])
  })

  it('should cancel on blur the edition of a chip that the parent removed', async () => {
    const handleChange = vi.fn(() => {})
    const { rerender } = await render(
      <MuiChipsInput
        value={['foo', 'bar']}
        blurBehavior="add"
        onChange={handleChange}
      />
    )
    await getChip('bar').dblClick()
    await rerender(
      <MuiChipsInput
        value={['foo']}
        blurBehavior="add"
        onChange={handleChange}
      />
    )
    await userEvent.tab()

    await expect.element(getInput()).toHaveValue('')
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('should not edit a chip with disableEditing', async () => {
    await render(<ControlledChipsInput value={['foo']} disableEditing />)
    await getChip('foo').dblClick()

    await expect.element(getInput()).toHaveValue('')
  })
})

describe('components/MuiChipsInput integration', () => {
  it('should keep ref on the root and inputRef on the input after a render', async () => {
    const ref = React.createRef<HTMLDivElement>()
    const inputRef = React.createRef<HTMLInputElement>()
    const { rerender } = await render(
      <MuiChipsInput ref={ref} inputRef={inputRef} value={['foo']} />
    )
    await rerender(
      <MuiChipsInput ref={ref} inputRef={inputRef} value={['foo', 'bar']} />
    )

    expect(ref.current).toHaveClass(chipsInputClasses.root)
    expect(inputRef.current).toBe(getInput().element())
  })

  it('should run the handlers of slotProps beside its own', async () => {
    const handleKeyDown = vi.fn(() => {})
    await render(
      <ControlledChipsInput
        slotProps={{
          htmlInput: () => {
            return { onKeyDown: handleKeyDown }
          }
        }}
      />
    )
    await typeText('a{Enter}')

    expect(handleKeyDown).toHaveBeenCalledTimes(2)
    await expect.element(getChip('a')).toBeVisible()
  })

  it.each([
    { startAdornment: <span>To:</span> },
    () => {
      return { startAdornment: <span>To:</span> }
    }
  ])(
    'should keep the chips beside the start adornment of the consumer',
    async (input) => {
      await render(
        <ControlledChipsInput value={['foo']} slotProps={{ input }} />
      )

      await expect.element(page.getByText('To:')).toBeVisible()
      await expect.element(getChip('foo')).toBeVisible()
    }
  )

  it('should keep the chips when the start adornment of the consumer is empty', async () => {
    await render(
      <ControlledChipsInput
        value={['foo']}
        slotProps={{ input: { startAdornment: null } }}
      />
    )

    await expect.element(getChip('foo')).toBeVisible()
  })

  it.each(['outlined', 'filled', 'standard'] as const)(
    'should keep the label above the chips in the %s variant',
    async (variant) => {
      await render(
        <MuiChipsInput variant={variant} label="Fruits" value={['foo']} />
      )
      const label = page.getByText('Fruits').first().element()
      const chip = getChip('foo').element()

      await expect
        .poll(() => {
          return label.getBoundingClientRect().bottom
        })
        .toBeLessThanOrEqual(chip.getBoundingClientRect().top + LABEL_LEADING)
    }
  )

  it('should read its default props from the theme', async () => {
    const components = {
      MuiButton: {},
      MuiChipsInput: {
        defaultProps: { hideClearButton: true },
        styleOverrides: {
          root: {
            variants: [
              { props: { hideClearButton: true }, style: { opacity: 0.5 } }
            ]
          }
        }
      }
    }
    const theme = createTheme({ components })
    await render(
      <ThemeProvider theme={theme}>
        <MuiChipsInput value={['foo']} classes={{ root: 'from-consumer' }} />
      </ThemeProvider>
    )

    await expect.element(getChip('foo')).toBeVisible()
    expect(page.getByTitle('Clear').elements()).toHaveLength(0)
    expect(document.querySelector('.from-consumer')).toHaveStyle({
      opacity: '0.5'
    })
  })
})
