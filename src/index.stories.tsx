import React from 'react'
import preview from '@storybook-config/preview'
import { MuiChipsInput, type MuiChipsInputProps } from './index'

const MAX_CHIP_LENGTH = 10

const meta = preview.meta({
  title: 'MuiChipsInput',
  component: MuiChipsInput
})

type ControlledChipsInputProps = MuiChipsInputProps

const ControlledChipsInput = (props: ControlledChipsInputProps) => {
  const [chips, setChips] = React.useState<string[]>(['test'])

  return <MuiChipsInput {...props} value={chips} onChange={setChips} />
}

export const Primary = meta.story({
  render: () => {
    return <ControlledChipsInput label="Fruits" blurBehavior="clear" />
  }
})

export const Validation = meta.story({
  render: () => {
    return (
      <ControlledChipsInput
        label="Fruits"
        validate={(chip) => {
          return [
            {
              isError: chip.length > MAX_CHIP_LENGTH,
              textError: 'A fruit has at most 10 characters.'
            },
            {
              isError: chip.includes('@'),
              textError: 'A fruit has no "@".'
            }
          ]
        }}
      />
    )
  }
})
