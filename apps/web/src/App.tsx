import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import { Dashboard } from './components/Dashboard'


function App() {
  return (
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Navigate to='/create-workflow' replace />} />
      <Route path='/create-workflow' element={<Dashboard />} />
     </Routes>
    </BrowserRouter> 
  )
}

export default App
