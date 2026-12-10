import { Outlet, useSearchParams } from "react-router"
import Header from './components/Header'
import { useState } from "react"

function App() {
  const [data, setData] = useState(null)
  const [options, setOptions] = useSearchParams()

  return <>
    <Header setOptions={setOptions} />
    <Outlet context={{ data, options, setData, setOptions }}  >
    </Outlet>
  </>
}

export default App
