import React, { useState } from 'react'
import { MetaAdsConnection } from './MetaAdsConnection'
import Layout from './Layout'

export const MetaAdsPage: React.FC = () => {
  const [connected, setConnected] = useState(false)

  const handleConnect = async () => {
    // In a real implementation, this would trigger the full OAuth flow
    // For now, we simulate the connection
    setConnected(true)
  }

  const handleDisconnect = () => {
    setConnected(false)
  }

  return (
    <Layout>
      <MetaAdsConnection
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
      />
    </Layout>
  )
}
