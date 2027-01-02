import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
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
  const [justAuthorized, setJustAuthorized] = useState(false)
  const location = useLocation()

  // Check if Facebook redirected back with an authorization code
  // Use useLocation to detect URL changes when Facebook OAuth redirect returns
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const code = params.get('code')
    if (code && !isConnecting) {
      // Exchange code for token via backend callback
      ;(async () => {
        setIsConnecting(true)
        setError(null)
        setShowAppInactive(false)
        try {
          const response = await axios.post('/mcp/oauth/meta-ads/callback', {
            code,
            redirect_uri: window.location.origin + '/callback'
          })
          const data = response.data
          if (data.error === 'app_inactive') {
            setError(data.message || 'This app is not currently accessible. The developer is aware of the issue.')
            setShowAppInactive(true)
          } else if (data.access_token) {
            setIsConnected(true)
            setJustAuthorized(true)
            // Clean up: remove code from URL and storage
            const url = new URL(window.location.href)
            url.searchParams.delete('code')
            window.history.pushState({}, document.title, url.pathname)
          } else {
            setError(data.message || 'OAuth flow failed')
            setShowAppInactive(true)
          }
        } catch (err: any) {
          setError(err.response?.data?.message || 'Failed to complete OAuth flow')
          setShowAppInactive(true)
        } finally {
          setIsConnecting(false)
        }
      })()
    }
  }, [location.search, isConnecting])

  const connect = async () => {
    setIsConnecting(true)
    setError(null)
    setShowAppInactive(false)
    setJustAuthorized(false)

    try {
      // Step 1: Get the OAuth authorization URL
      const response = await axios.get('/mcp/oauth/meta-ads/authorize', {
        params: { redirect_uri: window.location.origin + '/callback' }
      })

      const authUrl = response.data.authorization_url

      // Step 2: Redirect the user's browser to Facebook to authorize
      // Preserve the redirect by storing intent; callback handler will capture the code
      window.location.href = authUrl
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to start OAuth flow')
    } finally {
      setIsConnecting(false)
    }
  }

  const retry = async () => {
    setShowAppInactive(false)
    setError(null)
    // Clear the app_inactive flag; re-initiate flow
    const url = new URL(window.location.href)
    url.searchParams.delete('code')
    window.history.pushState({}, document.title, url.pathname)
    await connect()
  }

  if (justAuthorized) {
    return (
      <div className="meta-ads-connected">
        <h3>Meta Ads Connected</h3>
        <p>Your Meta Ads account is authorized.</p>
        {onDisconnect && <button onClick={onDisconnect}>Disconnect</button>}
      </div>
    )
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

      {!isConnecting && !showAppInactive && !justAuthorized && (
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
