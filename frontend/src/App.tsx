import { Route, Outlet, RouterRoutes } from 'react-router-dom'
import { MetaAdsPage } from './components/MetaAdsPage'
import Layout from './components/Layout'

function App() {
  return (
    <RouterRoutes>
      <Route path="/" element={<Layout><MetaAdsPage /></Layout>} />
    </RouterRoutes>
  )
}

export default App
