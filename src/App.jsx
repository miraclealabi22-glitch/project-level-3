import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import SignupPage from './pages/SignupPage'
import LandingPage from './pages/LandingPage'

import Explore from './pages/Explore'
import CreatePoll from './pages/CreatePoll'
import CreateElection from './pages/CreateElection'
import PollDetails from './pages/PollDetails'
import Elections from './pages/Elections'
import Analysis from './pages/Analysis'
import Archival from './pages/Archival'
import Profile from './pages/Profile'
import Help from './pages/Help'
import MobileDemo from './pages/MobileDemo'


import SuccessScreen from './pages/SuccessScreen'
import ProcessingVote from './pages/ProcessingVote'
import Logout from './pages/Logout'

// Private Route Component to check for token
const PrivateRoute = ({ element }) => {
  const token = localStorage.getItem('token')
  return token ? element : <Navigate to="/signin" replace />
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<Login />} />
        <Route path="/signup" element={<Register />} />

      
       
        <Route path="/dashboard" element={<MobileDemo />} />

        {/* Protected Routes */}
       =
        <Route path="/explore" element={<PrivateRoute element={<Explore />} />} />
        <Route path="/create-poll" element={<PrivateRoute element={<CreatePoll />} />} />
        <Route path="/create-election" element={<PrivateRoute element={<CreateElection />} />} />
        <Route path="/poll/:id" element={<PrivateRoute element={<PollDetails />} />} />
        <Route path="/elections" element={<PrivateRoute element={<Elections />} />} />
        <Route path="/analysis" element={<PrivateRoute element={<Analysis />} />} />
        <Route path="/archival" element={<PrivateRoute element={<Archival />} />} />
        <Route path="/profile" element={<PrivateRoute element={<Profile />} />} />
        <Route path="/help" element={<PrivateRoute element={<Help />} />} />
        <Route path="/success" element={<PrivateRoute element={<SuccessScreen />} />} />
        <Route path="/processing-vote" element={<PrivateRoute element={<ProcessingVote />} />} />
        <Route path="/logout" element={<PrivateRoute element={<Logout />} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App