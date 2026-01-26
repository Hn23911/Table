import { Routes, Route, Navigate } from "react-router-dom"
import StudentPage from "./StudentPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/list" replace />} />
      <Route path="/list" element={<StudentPage />} />
    </Routes>
  )
}

export default App
