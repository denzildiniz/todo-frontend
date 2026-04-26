export interface Task {
  _id: string
  title: string
  description?: string
  completed: boolean
  user: string
  createdAt: string
  updatedAt: string
}

export interface TaskListResponse {
  total: number
  page: number
  pages: number
  tasks: Task[]
}

export interface CreateTaskPayload {
  title: string
  description: string
}

export interface UpdateTaskPayload {
  title?: string
  description?: string
  completed?: boolean
}

export interface TaskQuery {
  page?: number
  limit?: number
  status?: string
  search?: string
  sort?: string
}
