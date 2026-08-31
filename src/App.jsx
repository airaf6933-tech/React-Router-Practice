import { Routes, Route } from 'react-router-dom'
import Dashboard from './Dashboard'
import ItemDetail from './ItemDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/item/:id" element={<ItemDetail />} />
    </Routes>
  )
}

export default App