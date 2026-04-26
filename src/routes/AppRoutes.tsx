import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "../pages/auth/Login"
import Register from "../pages/auth/Register"
import TaskList from "../pages/tasks/TaskList"
import ProtectedRoute from "../components/common/ProtectedRoute"
import Layout from "../components/layout/Layout"

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <TaskList />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}