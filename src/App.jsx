import { BrowserRouter, Routes, Route } from "react-router-dom"
import EmployeeProfilePage from "./pages/empProfilePage"
import NewExpensePage from "./pages/NEWreceipt"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmployeeProfilePage />} />
        <Route path="/new" element={<NewExpensePage />} />
      </Routes>
    </BrowserRouter> 
  )
}
