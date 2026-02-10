import { Routes, Route } from 'react-router-dom'
import Loginpage from './components/adminModules/Loginpage'
import Dashboard from './components/adminModules/Dashboard'
import SelectionPage from './components/adminModules/SelectionPage'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Loginpage />} />
      <Route path="/selection" element={<SelectionPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App
