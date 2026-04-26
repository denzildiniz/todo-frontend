import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import toast from "react-hot-toast"
import { taskService } from "../../services/taskService"
import type { Task } from "../../types/task.types"

export function useTaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Add Task form states
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  // Filter & Pagination states
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [status, setStatus] = useState("")
  const [search, setSearch] = useState("")
  const [searchInput, setSearchInput] = useState("")

  // Edit task states
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null)

  const fetchTasks = async () => {
    setLoading(true)
    try {
      const response = await taskService.getTasks({
        page,
        limit: 5,
        status: status || undefined,
        search: search || undefined
      })
      setTasks(response.tasks)
      setTotalPages(response.pages || 1)
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "COMM FAILURE")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, status, search])

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search !== searchInput) {
        setSearch(searchInput)
        setPage(1)
      }
    }, 500)
    return () => clearTimeout(timer)
  }, [searchInput, search])

  const handleCreateTask = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      return toast.error("OBJECTIVE TITLE IS REQUIRED")
    }

    setSaving(true)
    try {
      await taskService.createTask({
        title: title.trim(),
        description: description.trim()
      })
      setTitle("")
      setDescription("")
      toast.success("OBJECTIVE SECURED")
      if (page === 1) {
        fetchTasks()
      } else {
        setPage(1)
      }
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "ERROR SECURING OBJECTIVE")
    } finally {
      setSaving(false)
    }
  }

  const handleToggle = async (task: Task) => {
    try {
      const updated = await taskService.updateTask(task._id, { completed: !task.completed })
      setTasks((current) => current.map((item) => (item._id === task._id ? updated : item)))
      toast.success(updated.completed ? "OBJECTIVE COMPLETED" : "OBJECTIVE REOPENED")
      if (updated.completed && editingTaskId === task._id) {
        cancelEditing()
      }
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "UPDATE FAILED")
    }
  }

  const handleDelete = async (taskId: string) => {
    try {
      await taskService.deleteTask(taskId)
      toast.success("OBJECTIVE DESTROYED")
      fetchTasks()
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "DELETION FAILED")
    }
  }

  const startEditing = (task: Task) => {
    setEditingTaskId(task._id)
    setEditTitle(task.title)
    setEditDescription(task.description || "")
  }

  const cancelEditing = () => {
    setEditingTaskId(null)
    setEditTitle("")
    setEditDescription("")
  }

  const confirmDeleteTask = async () => {
    if (!deleteTaskId) return
    try {
      await handleDelete(deleteTaskId)
    } finally {
      setDeleteTaskId(null)
    }
  }

  const cancelDelete = () => {
    setDeleteTaskId(null)
  }

  const saveEditing = async (taskId: string) => {
    if (!editTitle.trim()) {
      return toast.error("OBJECTIVE TITLE CANNOT BE EMPTY")
    }
    try {
      const updated = await taskService.updateTask(taskId, {
        title: editTitle.trim(),
        description: editDescription.trim()
      })
      setTasks((current) => current.map((item) => (item._id === taskId ? updated : item)))
      setEditingTaskId(null)
      toast.success("DATA OVERWRITTEN")
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "OVERWRITE FAILED")
    }
  }

  const showFilters = tasks.length > 0 || status !== "" || search !== ""
  const taskToDelete = tasks.find((task) => task._id === deleteTaskId)

  return {
    tasks,
    loading,
    saving,
    title,
    setTitle,
    description,
    setDescription,
    page,
    setPage,
    totalPages,
    status,
    setStatus,
    search,
    searchInput,
    setSearchInput,
    editingTaskId,
    editTitle,
    setEditTitle,
    editDescription,
    setEditDescription,
    deleteTaskId,
    setDeleteTaskId,
    handleCreateTask,
    handleToggle,
    startEditing,
    cancelEditing,
    saveEditing,
    confirmDeleteTask,
    cancelDelete,
    showFilters,
    taskToDelete
  }
}
