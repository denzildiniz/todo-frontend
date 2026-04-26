import { useState, useEffect } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import toast from "react-hot-toast"

export function useLogin() {
  const { login, loading, user } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  useEffect(() => {
    if (user) {
      navigate("/")
    }
  }, [user, navigate])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      return toast.error("EMAIL AND PASSCODE ARE REQUIRED")
    }

    try {
      await login({ email, password })
      toast.success("Login successful")
      navigate("/")
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed")
    }
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    loading,
    handleSubmit
  }
}
