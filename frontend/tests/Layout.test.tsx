import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Layout from '../src/components/Layout'

describe('Layout', () => {
  it('renders the application header', () => {
    render(<Layout>content</Layout>)
    expect(screen.getByText('Password Strength Analyzer')).toBeInTheDocument()
  })

  it('renders children content', () => {
    render(<Layout><p>test child</p></Layout>)
    expect(screen.getByText('test child')).toBeInTheDocument()
  })

  it('renders a footer', () => {
    render(<Layout>content</Layout>)
    expect(screen.getByText(/no passwords are stored/i)).toBeInTheDocument()
  })
})
