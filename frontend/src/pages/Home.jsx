
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
function Home() {
  return (
    <div id="home" className="min-h-screen bg-blue-50">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
            Your Smart Academic Companion
          </span>

          <h1 className="mt-6 text-5xl font-bold text-gray-900 leading-tight">
            Study Smarter,
            <span className="text-blue-600"> Achieve More.</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Organise your subjects, manage assignments, prepare for exams
            and learn difficult concepts with your personal AI study assistant.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700">
              Get Started
            </button>

            <button className="border border-blue-600 text-blue-600 px-7 py-3 rounded-lg font-semibold hover:bg-blue-100">
              Explore Features
            </button>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            One platform. All your academic needs.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Your Study Dashboard
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-5 rounded-xl">
              <p className="text-gray-500 text-sm">Subjects</p>
              <h3 className="text-3xl font-bold text-blue-600">06</h3>
            </div>

            <div className="bg-green-50 p-5 rounded-xl">
              <p className="text-gray-500 text-sm">Tasks Completed</p>
              <h3 className="text-3xl font-bold text-green-600">12</h3>
            </div>

            <div className="bg-purple-50 p-5 rounded-xl col-span-2">
              <p className="text-gray-500 text-sm">AI Study Assistant</p>
              <h3 className="text-lg font-bold text-purple-700 mt-2">
                Learn. Revise. Practice.
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Generate notes, explanations and quizzes.
              </p>
            </div>
          </div>
        </div>

      </section>

<section id="features" className="bg-white py-20 px-6">
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-14">
      <h2 className="text-4xl font-bold text-gray-900">
        Everything You Need to Study Smarter
      </h2>
      <p className="text-gray-600 mt-4">
        One organised platform for your complete academic journey.
      </p>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {[
        ["📚", "Subject Management", "Organise subjects, syllabus and study materials in one place."],
        ["📖", "Syllabus-Based Learning", "Generate learning material according to selected units and topics."],
        ["🗂️", "Reference Notes", "Upload and organise your own reference notes for AI-powered learning."],
        ["🤖", "AI Study Assistant", "Generate notes, summaries, explanations and practice quizzes."],
        ["📝", "Assignment Tracker", "Manage assignment instructions, deadlines and completion status."],
        ["🎯", "PYQ Intelligence", "Find repeated questions and connect topics with previous-year papers."]
      ].map((feature, index) => (
        <div key={index} className="p-8 bg-blue-50 rounded-2xl hover:shadow-lg transition">
          <div className="text-4xl mb-5">{feature[0]}</div>
          <h3 className="text-xl font-bold text-gray-900">
            {feature[1]}
          </h3>
          <p className="text-gray-600 mt-3 leading-relaxed">
            {feature[2]}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>

<section id="about" className="py-20 px-6 bg-blue-50">
  <div className="max-w-5xl mx-auto text-center">

    <span className="text-blue-600 font-semibold">
      ABOUT STUDYMATE AI
    </span>

    <h2 className="text-4xl font-bold text-gray-900 mt-4">
      Making Student Life More Organised
    </h2>

    <p className="text-lg text-gray-600 mt-6 leading-relaxed">
      StudyMate AI is designed to help college students manage
      multiple subjects, organise academic resources, track
      assignments and prepare for examinations.

      With AI-powered learning assistance, students can generate
      personalised notes, understand difficult topics and practise
      using previous-year questions.
    </p>

    <div className="grid sm:grid-cols-3 gap-6 mt-12">

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold text-blue-600">
          Organise
        </h3>
        <p className="text-gray-600 mt-2">
          Keep academic resources organised.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold text-blue-600">
          Learn
        </h3>
        <p className="text-gray-600 mt-2">
          Understand concepts with AI assistance.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-bold text-blue-600">
          Improve
        </h3>
        <p className="text-gray-600 mt-2">
          Practise and track academic progress.
        </p>
      </div>

    </div>
  </div>
</section>
      <Footer />
    </div>
  )
}

export default Home
