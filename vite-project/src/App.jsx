import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import NavbarLayout from './Layout/NavbarLayout';

// Inline placeholder components for quick testing
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import ForgotPassword from './Pages/ForgotPassword';
import Home from './Pages/Home';
import Lessons from './Pages/Lessons';
import Quiz from './Pages/Quiz';
import Progress from './Pages/Progress';
import Profile from './Pages/Profile';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth routes (No Navbar) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Dashboard routes (With Navbar layout) */}
        <Route element={<NavbarLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
}