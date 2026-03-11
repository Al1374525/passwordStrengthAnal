import { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Password Strength Analyzer</h1>
        <p>Check how strong your password is and whether it has been compromised</p>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        <p>No passwords are stored or logged. Your data stays private.</p>
      </footer>
    </div>
  )
}
