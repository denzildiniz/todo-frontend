import { useTaskList } from "./useTaskList"
import Loader from "../../components/common/Loader"

export default function TaskList() {
  const {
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
  } = useTaskList()

  return (
    <>
      <section className="cyber-container" style={{ marginTop: '20px' }}>
        <form className="cyber-panel" onSubmit={handleCreateTask} style={{ marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="NEW OBJECTIVE TITLE"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="OBJECTIVE DETAILS (OPTIONAL)"
          value={description}
          onChange={(e) => setDescription(e.target.value.slice(0, 300))}
          rows={2}
          maxLength={300}
        />
        <div className="char-count">{description.length}/300</div>
        <button type="submit" disabled={saving}>
          {saving ? "UPLOADING..." : "ADD OBJECTIVE"}
        </button>
      </form>

      {showFilters && (
        <div className="task-filters">
          <input
            type="text"
            placeholder="SCAN LOGS..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <select 
            value={status} 
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(1)
            }}
          >
            <option value="">ALL STATUS</option>
            <option value="complete">COMPLETED</option>
            <option value="incomplete">PENDING</option>
          </select>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}><Loader /></div>
      ) : tasks.length === 0 ? (
        <p className="empty-state">
          {(search || status) ? "NO DATA MATCHES QUERY." : "NO OBJECTIVES FOUND. SYSTEM IDLE."}
        </p>
      ) : (
        <>
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task._id} className={`task-item ${task.completed ? "completed" : ""}`}>
                {editingTaskId === task._id ? (
                  <div className="flex-column">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value.slice(0, 300))}
                      rows={2}
                      maxLength={300}
                    />
                    <div className="char-count">{editDescription.length}/300</div>
                    <div className="flex-row">
                      <button type="button" onClick={() => saveEditing(task._id)}>CONFIRM</button>
                      <button type="button" className="secondary" onClick={cancelEditing}>ABORT</button>
                    </div>
                  </div>
                ) : (
                  <div className="task-card-area">
                    <div className="task-card">
                      <div className="task-card-left">
                        <label className="task-checkbox">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleToggle(task)}
                          />
                        </label>
                        <strong className="task-title">{task.title}</strong>
                        {task.description && (
                          <p className="task-desc">
                            {task.description.length > 300
                              ? `${task.description.slice(0, 300)}...`
                              : task.description}
                          </p>
                        )}
                      </div>
                      <div className="task-actions task-card-actions">
                        <button
                          type="button"
                          className="secondary"
                          onClick={() => startEditing(task)}
                          disabled={task.completed}
                          title={task.completed ? "COMPLETED OBJECTIVES CANNOT BE EDITED" : ""}
                        >
                          EDIT
                        </button>
                        <button type="button" className="danger" onClick={() => setDeleteTaskId(task._id)}>
                          DEL
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {deleteTaskId && (
            <div className="confirmation-modal-overlay">
              <div className="confirmation-modal">
                <h2>Delete objective?</h2>
                <p>Confirm deletion of "{taskToDelete?.title || 'this objective'}".</p>
                <div className="modal-actions">
                  <button type="button" className="secondary" onClick={cancelDelete}>
                    CANCEL
                  </button>
                  <button type="button" className="danger" onClick={confirmDeleteTask}>
                    DELETE
                  </button>
                </div>
              </div>
            </div>
          )}

          {totalPages > 1 && (
            <div className="pagination">
              <button 
                className="secondary"
                onClick={() => setPage(p => Math.max(1, p - 1))} 
                disabled={page === 1}
              >
                &lt; PREV
              </button>
              <span>{page} / {totalPages}</span>
              <button 
                className="secondary"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))} 
                disabled={page === totalPages}
              >
                NEXT &gt;
              </button>
            </div>
          )}
        </>
      )}
      </section>
    </>
  )
}
