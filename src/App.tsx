import { useRoutes } from 'react-router-dom'
import { routesConfig } from './config/routes'
import { ScrollToTop } from './components/Common/ScrollToTop'

function App() {
  const routes = useRoutes(routesConfig)
  return (
    <>
      <ScrollToTop />
      {routes}
    </>
  )
}

export default App
