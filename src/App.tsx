import { Routes, Route } from "react-router-dom"

import Login from "./components/Login"
import Dashboard from "./components/Dashboard"
import DashboardOverview from "./components/DashboardOverview"
import Products from "./components/Products"
import Users from "./components/Users"
import Posts from "./components/Posts"
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<DashboardOverview />} />
          <Route path="products" element={<Products />} />
          <Route path="users" element={<Users />} />
          <Route path="posts" element={<Posts />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App