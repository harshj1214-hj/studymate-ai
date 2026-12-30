
import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"

function SubjectDashboard() {
const [searchParams] = useSearchParams()

const subjectName = searchParams.get("name") || "Data Structures"
const subjectCode = searchParams.get("code") || "CS301"

const [activeTab, setActiveTab] = useState(
  searchParams.get("tab") || "Overview"
)
  const tabs = [
    "Overview",
    "Syllabus",
    "Assignments",
    "My Notes",
    "Reference Notes",
    "PYQ Library",
    "AI Assistant",
  ]

  const sections = {
    Overview: (
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-6 rounded-xl">
          <h3 className="text-lg font-bold">Subject Progress</h3>
          <p className="text-3xl text-blue-600 font-bold mt-3">75%</p>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
            <div className="bg-blue-600 h-2 rounded-full w-3/4"></div>
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-xl">
          <h3 className="text-lg font-bold">Study Resources</h3>
          <p className="text-gray-600 mt-3">Syllabus, notes and PYQs in one place.</p>
        </div>
      </div>
    ),

    Syllabus: (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold mb-4">Subject Syllabus</h3>
        {["Unit 1 - Introduction", "Unit 2 - Core Concepts", "Unit 3 - Advanced Topics", "Unit 4 - Applications", "Unit 5 - Revision"].map((unit, i) => (
          <div key={i} className="p-4 border-b text-gray-700">{unit}</div>
        ))}
        <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg">
          Upload Syllabus
        </button>
      </div>
    ),

    Assignments: (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold mb-4">Subject Assignments</h3>
        <p className="text-gray-600">View and manage assignments for this subject.</p>
        <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg">
          + Add Assignment
        </button>
      </div>
    ),

    "My Notes": (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold mb-4">My Notes</h3>
        <p className="text-gray-600">Create and organise your personal study notes.</p>
        <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg">
          + Create Note
        </button>
      </div>
    ),

    "Reference Notes": (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold mb-4">Reference Notes Library</h3>
        <p className="text-gray-600">Upload and organise reference PDFs and documents by unit or topic.</p>
        <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg">
          Upload Reference Notes
        </button>
      </div>
    ),

    "PYQ Library": (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold mb-4">Previous Year Questions</h3>
        <p className="text-gray-600">Organise previous-year question papers and find repeated questions.</p>
        <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg">
          Upload PYQ Paper
        </button>
      </div>
    ),

    "AI Assistant": (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold mb-4">AI Study Assistant</h3>
        <p className="text-gray-600">Generate personalised study materials for this subject.</p>
        <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg">
          Start Learning
        </button>
      </div>
    ),
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <nav className="bg-white shadow-sm px-8 py-5 flex justify-between">
        <h1 className="text-2xl font-bold text-blue-600">StudyMate AI</h1>
        <a href="/dashboard" className="text-blue-600 font-medium">
          ← Dashboard
        </a>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="mb-8">
          <p className="text-blue-600 font-semibold">MY SUBJECTS / CS301</p>
          <h2 className="text-3xl font-bold mt-3">Data Structures</h2>
          <p className="text-gray-500 mt-2">Manage your syllabus, notes, assignments and exam preparation.</p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap px-5 py-3 rounded-lg font-medium ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-600 hover:bg-blue-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="min-h-64">
          {sections[activeTab]}
        </div>

      </main>
    </div>
  )
}

export default SubjectDashboard
