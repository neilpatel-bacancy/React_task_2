import './App.css'
import Login from './components/Login.tsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            {/* <Route path = "*" element = {<Global />} /> */}
          </Routes>
        </BrowserRouter>
  )
}

export default App
