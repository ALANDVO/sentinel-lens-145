import React from 'react'
import Footer from './Footer'

const Layout: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <div className="layout">
      <header className="header">
        <h1>sentinel-lens-145</h1>
        <p>A local-first desktop workspace for persistent AI teammates</p>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
