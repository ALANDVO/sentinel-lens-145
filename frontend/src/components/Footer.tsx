import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <span>
          Built by <a href="https://alanvo.net" target="_blank" rel="noopener">Alan Vo</a>
        </span>
        <span> |</span>
        <span>
          <a href="https://x.com/alanvoasi" target="_blank" rel="noopener">@alanvoasi</a>
        </span>
      </div>
      <div className="footer-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/docs">Documentation</a>
      </div>
    </footer>
  )
}

export default Footer
