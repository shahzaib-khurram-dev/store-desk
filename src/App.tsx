import { Outlet, useSearchParams } from "react-router"
import Header from './components/Header'
import { useState } from "react"
import ErrorBoundary from './components/ErrorBoundary.tsx'

function App() {
  const [data, setData] = useState(null)
  const [options, setOptions] = useSearchParams()

  return <>
    <Header setOptions={setOptions} />
    <ErrorBoundary>
      <Outlet context={{ data, options, setData, setOptions }}  >
      </Outlet>
    </ErrorBoundary>
  </>
}

export default App
