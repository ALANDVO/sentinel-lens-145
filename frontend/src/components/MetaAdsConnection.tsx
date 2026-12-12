import { useState, useEffect } from 'react'
import axios from 'axios'

interface MetaAdsConnectionProps {
  onConnect?: () => void
  onDisconnect?: () => void
}

export const MetaAdsConnection: React.FC<MetaAdsConnectionProps> = ({
  onConnect,
  onDisconnect
}) => {
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showAppInactive, setShowAppInactive] = useState(false)

  const connect = async () => {
    setIsConnecting(true)
    setError(null)
    setShowAppInactive(false)

    try {
      const response = await axios.post(
        "/mcp/oauth/meta-ads/callback",
        { code: "", redirect_uri: window.location.origin + "/callback" }
      )

      if (response.data.status === "success") {
        setIsConnected(true)
        if (onConnect) onConnect()
      } else if (response.data.status === "error") {
        // Handle app_inactive error specifically
        if (response.data.type === "app_inactive") {
          setError(response.data.message)
          setShowAppInactive(true)
        } else {
          setError(response.data.message)
        }
      } else {
        setError("Unexpected response from server")
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Connection failed")
    } finally {
      setIsConnecting(false)
    }
  }

  const retry = async () => {
    setShowAppInactive(false)
    setError(null)
    await connect()
  }

  if (isConnected) {
    return (
      <div className="meta-ads-connected">
        <h3>Meta Ads Connected</h3>
        <p>Your Meta Ads account is authorized.</p>
        {onDisconnect && <button onClick={onDisconnect}>Disconnect</button>}
      </div>
    )
  }

  return (
    <div className="meta-ads-connection">
      <h3>Connect Meta Ads</h3>
      <p>
        Connect your Meta Ads account to enable AI agents to manage your advertising campaigns.
      </p>

      {showAppInactive && (
        <div className="app-inactive-banner">
          <div className="banner-content">
            <strong>App inactive</strong>
            <p>{error}</p>
            <button onClick={retry} className="retry-button">
              Try Again
            </button>
            <p className="small-print">
              This app is not currently accessible. The developer is aware of the issue.
            </p>
          </div>
        </div>
      )}

      {!isConnecting && !showAppInactive && (
        <button onClick={connect} className="connect-button">
          Connect
        </button>
      )}

      {isConnecting && (
        <p className="connecting">Connecting...</p>
      )}
    </div>
  )
}
