
import { Link } from "react-router-dom"

function Dashboard() {
  const subjects = [
    {
      name: "Data Structures",
      code: "CS301",
      progress: 75,
      color: "bg-blue-500",
    },
    {
      name: "Database Management",
      code: "CS302",
      progress: 60,
      color: "bg-purple-500",
    },
    {
      name: "Operating Systems",
      code: "CS303",
      progress: 45,
      color: "bg-green-500",
    },
    {
      name: "Machine Learning",
      code: "CS304",
      progress: 85,
      color: "bg-orange-500",
    },
  ]

  const stats = [
    { title: "Total Subjects", value: "04", color: "text-blue-600" },
    { title: "Pending Tasks", value: "08", color: "text-orange-600" },
    { title: "Completed Tasks", value: "12", color: "text-green-600" },
    { title: "Study Progress", value: "68%", color: "text-purple-600" },
  ]

  // Demo assignment data
  const assignments = [
    {
      title: "Linked List Implementation",
      subject: "Data Structures",
      code: "CS301",
      deadline: "Tomorrow",
      status: "Pending",
      statusColor: "bg-red-100 text-red-600",
    },
    {
      title: "Database Normalization",
      subject: "Database Management",
      code: "CS302",
      deadline: "28 Dec",
      status: "In Progress",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Process Scheduling Report",
      subject: "Operating Systems",
      code: "CS303",
      deadline: "30 Dec",
      status: "Pending",
      statusColor: "bg-red-100 text-red-600",
    },
  ]

  const quickAccess = [
    {
      title: "Assignments",
      description: "Add and track your academic assignments.",
      icon: "📝",
      tab: "Assignments",
    },
    {
      title: "Syllabus",
      description: "Manage your syllabus, units and topics.",
      icon: "📖",
      tab: "Syllabus",
    },
    {
      title: "Reference Notes",
      description: "Upload and organise reference materials.",
      icon: "📚",
      tab: "Reference Notes",
    },
    {
      title: "PYQ Library",
      description: "Access previous-year question papers.",
      icon: "📄",
      tab: "PYQ Library",
    },
    {
      title: "AI Study Assistant",
      description: "Generate notes, summaries and quizzes.",
      icon: "🤖",
      tab: "AI Assistant",
    },
    {
      title: "My Notes",
      description: "Access your personal study notes.",
      icon: "📒",
      tab: "My Notes",
    },
  ]

  const defaultSubject = subjects[0]

  const subjectUrl = (subject, tab) =>
    `/subject?name=${encodeURIComponent(subject.name)}&code=${subject.code}&tab=${encodeURIComponent(tab)}`

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white shadow-sm px-6 md:px-10 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          StudyMate AI
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-600 hover:text-blue-600">
            Home
          </Link>

          <span className="text-gray-700 font-medium">
            Student Dashboard
          </span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-10 py-10">

        {/* Welcome */}
        <div className="mb-10">
          <p className="text-blue-600 font-semibold mb-2">
            STUDENT WORKSPACE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Welcome Back, Student!
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your subjects, assignments and study activities
            from one place.
          </p>
        </div>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <p className="text-gray-500 text-sm">
                {stat.title}
              </p>

              <h2 className={`text-3xl font-bold mt-3 ${stat.color}`}>
                {stat.value}
              </h2>
            </div>
          ))}
        </section>

        {/* Subjects */}
        <section className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              My Subjects
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Select a subject to manage its academic activities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <Link
                key={subject.code}
                to={subjectUrl(subject, "Overview")}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition"
              >
                <p className="text-sm text-gray-500">
                  {subject.code}
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-2">
                  {subject.name}
                </h3>

                <div className="w-full bg-gray-200 h-2 rounded-full mt-5">
                  <div
                    className={`${subject.color} h-2 rounded-full`}
                    style={{ width: `${subject.progress}%` }}
                  />
                </div>

                <p className="text-sm text-gray-500 mt-2">
                  {subject.progress}% completed
                </p>

                <p className="text-blue-600 text-sm font-semibold mt-4">
                  Open Subject →
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Upcoming Assignments */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Upcoming Assignments
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Keep track of your academic deadlines.
              </p>
            </div>

            <Link
              to={subjectUrl(defaultSubject, "Assignments")}
              className="text-blue-600 font-semibold text-sm"
            >
              Manage Assignments →
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {assignments.map((assignment, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b last:border-b-0"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {assignment.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {assignment.subject} ({assignment.code})
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">
                    {assignment.deadline}
                  </span>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${assignment.statusColor}`}
                  >
                    {assignment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Access */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Quick Access
          </h2>

          <p className="text-gray-500 text-sm mb-6">
            Quickly access your academic tools.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickAccess.map((item) => (
              <Link
                key={item.title}
                to={subjectUrl(defaultSubject, item.tab)}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition"
              >
                <div className="text-3xl mb-4">
                  {item.icon}
                </div>

                <h3 className="font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  {item.description}
                </p>

                <p className="text-blue-600 text-sm font-semibold mt-4">
                  Open →
                </p>
              </Link>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}

export default Dashboard
