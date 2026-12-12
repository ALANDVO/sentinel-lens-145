import React from 'react'
import { createRoot } from 'react-dom'
import { MetaAdsPage } from './components/MetaAdsPage'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MetaAdsPage />
  </React.StrictMode>
)
