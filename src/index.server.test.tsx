import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MuiChipsInput } from './index'

describe('components/MuiChipsInput on the server', () => {
  it('should render its value without a browser', () => {
    const html = renderToString(
      <MuiChipsInput name="tags" defaultValue={['foo', 'bar']} />
    )

    expect(html).toContain('name="tags" value="foo"')
    expect(html).toContain('name="tags" value="bar"')
  })
})
