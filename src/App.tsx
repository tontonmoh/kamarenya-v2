import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Project from './pages/Project'
import Mooc from './pages/Mooc'
import Testimonials from './pages/Testimonials'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Verify from './pages/Verify'
import Admin from './pages/Admin'
import AmbassadorForm from './pages/AmbassadorForm'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projet" element={<Project />} />
        <Route path="/mooc" element={<Mooc />} />
        <Route path="/temoignages" element={<Testimonials />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify/:certNumber" element={<Verify />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/ambassadeur" element={<AmbassadorForm />} />
      </Route>
    </Routes>
  )
}
