import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './Pages/Home'


function App() {
  return (
    <>
      <Routes>
        
        <Route path="/" element={<Navigate to="/todo-list" />} />

        
        <Route path="/todo-list" element={<Home />} />

        
      </Routes>
    
    </>
   
  )
}

export default App
