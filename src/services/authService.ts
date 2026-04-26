import api from "../api/axios"
import { API } from "../api/endpoints"
import type { LoginPayload, RegisterPayload, AuthResponse } from "../types/auth.types"

export const authService = {

  register: async (data: RegisterPayload) => {
    const res = await api.post(API.REGISTER, data)
    return res.data
  },

  login: async (data: LoginPayload): Promise<AuthResponse> => {
    const res = await api.post(API.LOGIN, data)
    return res.data
  }

}