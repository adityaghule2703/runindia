import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Logout = ({ setIsAuthenticated }) => {
  const navigate = useNavigate()

  useEffect(() => {
    const performLogout = async () => {
      try {
        const token = localStorage.getItem('token')
        
        if (token) {
          // Call the logout API with the token in the Authorization header
          await axios.post('https://codiantsolutions.com/api/auth/user/logout', {}, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
        }
      } catch (error) {
        console.error('Logout API error:', error)
        // Even if the API call fails, we'll still clear local storage and redirect
      } finally {
        // Clear the token and any other user data from localStorage
        localStorage.removeItem('token')
        localStorage.removeItem('emailForVerification')
        
        // Update authentication state
        setIsAuthenticated(false)
        
        // Redirect to login page
        navigate('/login')
      }
    }

    performLogout()
  }, [setIsAuthenticated, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Logging out...</p>
      </div>
    </div>
  )
}

export default Logout