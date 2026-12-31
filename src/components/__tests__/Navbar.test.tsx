import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Navbar } from '../Navbar'
import { BRAND } from '../../data/dojoData'

describe('Navbar', () => {
  it('renders brand and simple text navigation links', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: BRAND.name })).toHaveAttribute(
      'href',
      '#top',
    )
    expect(screen.getByRole('link', { name: 'Philosophy' })).toHaveAttribute(
      'href',
      '#philosophy',
    )
    expect(screen.getByRole('link', { name: 'Training' })).toHaveAttribute(
      'href',
      '#programs',
    )
    expect(screen.getByRole('link', { name: 'Dojos' })).toHaveAttribute(
      'href',
      '#dojos',
    )
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '#contact',
    )
  })
})
