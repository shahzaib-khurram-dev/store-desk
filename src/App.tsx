import { Outlet } from "react-router"
import Header from './components/Header'
import { useState } from "react"
import ErrorBoundary from './components/ErrorBoundary.tsx'

function App() {
  const [data, setData] = useState(null)

  return <>
    <Header />
    <ErrorBoundary>
      <Outlet context={{ data, setData }}  >
      </Outlet>
    </ErrorBoundary>
  </>
}

export default App
