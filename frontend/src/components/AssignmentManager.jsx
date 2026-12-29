
import { useState } from "react"

function AssignmentManager({ subjectName }) {
  const [assignments, setAssignments] = useState([])

  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "Medium",
    status: "Pending",
  })

  const [editingId, setEditingId] = useState(null)

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.title.trim() || !form.deadline) {
      alert("Please enter an assignment title and deadline.")
      return
    }

    if (editingId) {
      setAssignments((previous) =>
        previous.map((assignment) =>
          assignment.id === editingId
            ? { ...form, id: editingId }
            : assignment
        )
      )

      setEditingId(null)
    } else {
      setAssignments((previous) => [
        ...previous,
        {
          ...form,
          id: Date.now(),
          subject: subjectName,
        },
      ])
    }

    setForm({
      title: "",
      description: "",
      deadline: "",
      priority: "Medium",
      status: "Pending",
    })
  }

  const editAssignment = (assignment) => {
    setForm({
      title: assignment.title,
      description: assignment.description,
      deadline: assignment.deadline,
      priority: assignment.priority,
      status: assignment.status,
    })

    setEditingId(assignment.id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const deleteAssignment = (id) => {
    if (!window.confirm("Delete this assignment?")) return

    setAssignments((previous) =>
      previous.filter((assignment) => assignment.id !== id)
    )

    if (editingId === id) {
      setEditingId(null)
      setForm({
        title: "",
        description: "",
        deadline: "",
        priority: "Medium",
        status: "Pending",
      })
    }
  }

  const updateStatus = (id, status) => {
    setAssignments((previous) =>
      previous.map((assignment) =>
        assignment.id === id
          ? { ...assignment, status }
          : assignment
      )
    )
  }

  const priorityStyle = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-red-100 text-red-700",
  }

  const statusStyle = {
    Pending: "bg-red-100 text-red-700",
    "In Progress": "bg-yellow-100 text-yellow-700",
    Completed: "bg-green-100 text-green-700",
  }

  const sortedAssignments = [...assignments].sort(
    (a, b) => new Date(a.deadline) - new Date(b.deadline)
  )

  const pendingCount = assignments.filter(
    (a) => a.status === "Pending"
  ).length

  const progressCount = assignments.filter(
    (a) => a.status === "In Progress"
  ).length

  const completedCount = assignments.filter(
    (a) => a.status === "Completed"
  ).length

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Assignment Manager
        </h2>

        <p className="text-gray-500 mt-2">
          Organise and track assignments for {subjectName}.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500 text-sm">Pending</p>
          <h3 className="text-2xl font-bold text-red-600 mt-2">
            {pendingCount}
          </h3>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500 text-sm">In Progress</p>
          <h3 className="text-2xl font-bold text-yellow-600 mt-2">
            {progressCount}
          </h3>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500 text-sm">Completed</p>
          <h3 className="text-2xl font-bold text-green-600 mt-2">
            {completedCount}
          </h3>
        </div>
      </div>

      {/* Add Assignment Form */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-5">
          {editingId ? "Edit Assignment" : "Add New Assignment"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-2">
              Assignment Title
            </label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter assignment title"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter assignment instructions"
              rows="3"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Deadline
              </label>

              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                min={new Date().toLocaleDateString("en-CA")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Priority
              </label>

              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Assignment Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              {editingId ? "Update Assignment" : "+ Add Assignment"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null)
                  setForm({
                    title: "",
                    description: "",
                    deadline: "",
                    priority: "Medium",
                    status: "Pending",
                  })
                }}
                className="bg-gray-200 text-gray-700 px-5 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Assignment List */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-5">
          My Assignments ({assignments.length})
        </h3>

        {sortedAssignments.length === 0 ? (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-10 text-center">
            <div className="text-4xl mb-3">📝</div>

            <h4 className="font-bold text-gray-800">
              No Assignments Yet
            </h4>

            <p className="text-gray-500 text-sm mt-2">
              Add your first assignment using the form above.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="bg-white rounded-xl shadow-sm p-5"
              >
                <div className="flex flex-col md:flex-row justify-between gap-4">

                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg">
                      {assignment.title}
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                      {assignment.subject}
                    </p>

                    {assignment.description && (
                      <p className="text-gray-600 text-sm mt-3">
                        {assignment.description}
                      </p>
                    )}

                    <p className="text-sm text-gray-500 mt-3">
                      Deadline: {assignment.deadline}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${priorityStyle[assignment.priority]}`}>
                        {assignment.priority} Priority
                      </span>

                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusStyle[assignment.status]}`}>
                        {assignment.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 md:w-44">
                    <label className="text-xs text-gray-500">
                      Update Status
                    </label>

                    <select
                      value={assignment.status}
                      onChange={(event) =>
                        updateStatus(assignment.id, event.target.value)
                      }
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>

                    <button
                      onClick={() => editAssignment(assignment)}
                      className="text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-semibold"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteAssignment(assignment.id)}
                      className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default AssignmentManager
