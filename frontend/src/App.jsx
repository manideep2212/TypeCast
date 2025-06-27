
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Profile from "./components/Profile";
import TypingTest from "./components/TypingTest";
import Leaderboard from "./components/Leaderboard";
import Signup from "./components/Signup";
import Login from "./components/Login";

function App() {
  const [user, setUser] = useState({ name: "Kalyan", email: "kalyan@example.com" });

  const handleLogout = () => setUser(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout user={user} onLogout={handleLogout} />}>
          <Route index element={<Home />} />
          <Route path="typingtest" element={<TypingTest />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="profile" element={<Profile user={{ ...user, wpm: 75, accuracy: 92, testsTaken: 12 }} />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login onLogin={(u) => setUser(u)} />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
