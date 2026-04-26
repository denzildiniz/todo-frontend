import { useState, useEffect } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { authService } from "../../services/authService"
import { useAuth } from "../../hooks/useAuth"
import toast from "react-hot-toast"

export function useRegister() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      navigate("/")
    }
  }, [user, navigate])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !password.trim()) {
      return toast.error("ALL FIELDS ARE REQUIRED")
    }

    setLoading(true)

    try {
      await authService.register({ name, email, password })
      toast.success("Account created")
      navigate("/login")
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    loading,
    handleSubmit
  }
}
