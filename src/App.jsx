import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Login from './Login'
import SignUp from './SignUp'
import CreateElection from './pages/CreateElection'
import Elections from './pages/Elections'
import Results from './pages/Results'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Analysis from './pages/Analysis'
import Archival from './pages/Archival'
import Help from './pages/Help'
import Logout from './pages/Logout'

const App = () => {
  return (
    <div>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<SignUp />} />
  <Route path="/create-election" element={<CreateElection />} />
  <Route path="/elections" element={<Elections />} />
  <Route path="/results" element={<Results />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/settings" element={<Settings />} />
  <Route path="/analysis" element={<Analysis />} />
  <Route path="/archival" element={<Archival />} />
  <Route path="/help" element={<Help />} />
  <Route path="/logout" element={<Logout />} />
</Routes>
</BrowserRouter>
    </div>
  )
}

export default App