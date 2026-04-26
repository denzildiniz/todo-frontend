import api from "../api/axios"
import { API } from "../api/endpoints"
import type { CreateTaskPayload, UpdateTaskPayload, TaskListResponse, TaskQuery } from "../types/task.types"

export const taskService = {
  getTasks: async (params?: TaskQuery) => {
    const res = await api.get<TaskListResponse>(API.TASKS, { params })
    return res.data
  },

  createTask: async (data: CreateTaskPayload) => {
    const res = await api.post(API.TASKS, data)
    return res.data
  },

  updateTask: async (id: string, data: UpdateTaskPayload) => {
    const res = await api.patch(`${API.TASKS}/${id}`, data)
    return res.data
  },

  deleteTask: async (id: string) => {
    const res = await api.delete(`${API.TASKS}/${id}`)
    return res.data
  }
}
