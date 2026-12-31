import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('App', () => {
  it('mounts the full MYDOJO journey without errors', () => {
    const { container } = render(<App />)

    expect(container.querySelector('#top')).toBeInTheDocument()
    expect(container.querySelector('#philosophy')).toBeInTheDocument()
    expect(container.querySelector('#programs')).toBeInTheDocument()
    expect(container.querySelector('#discipline')).toBeInTheDocument()
    expect(container.querySelector('#dojos')).toBeInTheDocument()
    expect(container.querySelector('#contact')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'MYDOJO',
    )
  })
})
