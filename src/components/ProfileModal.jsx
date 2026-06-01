import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const ProfileModal = ({ onClose }) => {
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true' || localStorage.getItem('userId')
    
    if (isLoggedIn) {
      // If logged in, redirect to account page (or home for now)
      onClose()
      navigate('/my-orders')
    } else {
      // If not logged in, redirect to login page
      onClose()
      navigate('/login')
    }
  }, [navigate, onClose])

  return null
}

export default ProfileModal
