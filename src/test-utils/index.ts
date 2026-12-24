import type { RenderResult } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

export function getInputElement(screen: RenderResult) {
  return screen.getByRole('textbox')
}

export function getClearAllButton(screen: RenderResult) {
  return screen.getByTitle('Clear')
}

export function queryClearAllButton(screen: RenderResult) {
  return screen.queryByTitle('Clear')
}

export async function typeInInputElement(screen: RenderResult, value: string) {
  const user = userEvent.setup({ delay: 1 })
  await user.type(getInputElement(screen), value)
}

export async function addChip(screen: RenderResult, chipValue: string) {
  const user = userEvent.setup()
  await typeInInputElement(screen, chipValue)
  await user.keyboard('{enter}')
}

export async function deleteChip(screen: RenderResult, chipIndex: number) {
  const user = userEvent.setup()
  // oxlint-disable-next-line testing-library/no-test-id-queries -- MUI renders the chip delete icon as an aria-hidden svg, with no role and no name
  const deleteSvg = screen.getAllByTestId('CancelIcon')[chipIndex]

  if (!deleteSvg) {
    throw new Error(`No delete icon at index ${chipIndex}`)
  }

  await user.click(deleteSvg)
}

export async function clearAllChips(screen: RenderResult) {
  const user = userEvent.setup()
  await user.click(getClearAllButton(screen))
}
