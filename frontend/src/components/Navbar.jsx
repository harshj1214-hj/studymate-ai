import { Link } from "react-router-dom"
function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
      <h1 className="text-2xl font-bold text-blue-600">
        StudyMate AI
      </h1>

      <div className="hidden md:flex items-center gap-8 text-gray-600">
        <a href="#home" className="hover:text-blue-600">Home</a>
        <a href="#features" className="hover:text-blue-600">Features</a>
        <a href="#about" className="hover:text-blue-600">About</a>
      </div>

      <div className="flex gap-3">
  <Link
    to="/login"
    className="px-4 py-2 text-blue-600 font-medium"
  >
    Login
  </Link>

  <Link
    to="/register"
    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
  >
    Get Started
  </Link>
</div>
    </nav>
  )
}

export default Navbar
