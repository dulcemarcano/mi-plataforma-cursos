import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LogOut } from 'lucide-react'

function MainLayout() {
  const { session, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-slate-900 text-white shadow-lg z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold">
              Academy
            </Link>
            
            {/* Navigation Links */}
            <div className="flex items-center gap-6">
              <Link to="/curso" className="hover:text-gray-300 transition-colors">
                Cursos
              </Link>
              {session ? (
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 hover:text-gray-300 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Cerrar Sesión
                </button>
              ) : (
                <Link to="/login" className="hover:text-gray-300 transition-colors">
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <div className="pt-16">
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout

