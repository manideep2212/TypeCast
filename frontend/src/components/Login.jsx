// Login.jsx
import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    onLogin({ email }); // Replace with actual auth logic
  };

  return (
    <div className="min-h-screen bg-black text-cyan-300 font-[Orbitron] flex items-center justify-center px-6">
      <form
        onSubmit={handleLogin}
        className="bg-neutral-900 p-8 rounded-lg border border-cyan-500 shadow-[0_0_20px_#00ffff90] w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl text-lime-400 tracking-widest uppercase text-center">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded bg-black text-cyan-300 border border-cyan-500 focus:outline-none focus:border-lime-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded bg-black text-cyan-300 border border-cyan-500 focus:outline-none focus:border-lime-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-cyan-500 hover:bg-lime-400 text-black font-bold py-3 rounded shadow-[0_0_12px_#00ffff]"
        >
          Log In
        </button>
      </form>
    </div>
  );
}

export default Login;
