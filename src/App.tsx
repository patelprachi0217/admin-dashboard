import { Routes, Route } from "react-router-dom"

import Login from "./components/Login"
import Dashboard from "./components/Dashboard"
import DashboardOverview from "./components/DashboardOverview"
import Products from "./components/Products"
import Users from "./components/Users"
import Posts from "./components/Posts"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="/dashboard" element={<DashboardOverview />} />
        <Route path="products" element={<Products />} />
        <Route path="users" element={<Users />} />
        <Route path="posts" element={<Posts />} />
      </Route>
    </Routes>
  )
}

export default App